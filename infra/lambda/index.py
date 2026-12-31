import base64
import json
import os
import re
import time
import uuid
from datetime import datetime, timedelta, timezone

import boto3

from email_template import (
    render_auto_reply_html,
    render_auto_reply_text,
    render_email_html,
    render_email_text,
)

TABLE_NAME = os.environ.get('TABLE_NAME', 'tungnd-contact')
ANALYTICS_TABLE = os.environ.get('ANALYTICS_TABLE', 'tungnd-analytics')
SENDER = os.environ.get('SES_SENDER', 'Tung Nguyen <hello@tungnd.tech>')
RECIPIENT = os.environ.get('SES_RECIPIENT', 'tungnguyenls2008@gmail.com')

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table(TABLE_NAME)
analytics_table = dynamodb.Table(ANALYTICS_TABLE)
ses = boto3.client('sesv2')

EMAIL_RE = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]{2,}$')
TOPIC_LABELS = {
    'call': 'Booking a 15-min call',
    'job': 'Job opportunity',
    'project': 'Project / freelance work',
    'audit': 'AWS / architecture review',
    'other': 'Other',
}


def get_header(headers, name):
    for key, value in (headers or {}).items():
        if key.lower() == name.lower():
            return value
    return ''


def respond(status, body):
    # CORS headers are added by the Lambda Function URL.
    return {'statusCode': status, 'headers': {'Content-Type': 'application/json'}, 'body': json.dumps(body)}


def send_email(to_address, subject, text_body, html_body, reply_to=''):
    kwargs = {
        'FromEmailAddress': SENDER,
        'Destination': {'ToAddresses': [to_address]},
        'Content': {
            'Simple': {
                'Subject': {'Data': subject, 'Charset': 'UTF-8'},
                'Body': {
                    'Text': {'Data': text_body, 'Charset': 'UTF-8'},
                    'Html': {'Data': html_body, 'Charset': 'UTF-8'},
                },
            }
        },
    }
    if reply_to:
        kwargs['ReplyToAddresses'] = [reply_to]
    return ses.send_email(**kwargs)


def handle_event(payload):
    event_name = str(payload.get('event', 'event')).strip()[:60] or 'event'
    entry_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc)
    attribution = payload.get('attribution')
    if not isinstance(attribution, (dict, list)):
        attribution = {}
    item = {
        'id': entry_id,
        'kind': 'event',
        'event': event_name,
        'path': str(payload.get('path', ''))[:200],
        'title': str(payload.get('title', ''))[:200],
        'lang': str(payload.get('lang', 'en'))[:10],
        'theme': str(payload.get('theme', 'classic'))[:30],
        'ref': str(payload.get('ref', ''))[:120],
        'attribution': json.dumps(attribution)[:800],
        'referrer': str(payload.get('referrer', ''))[:200],
        'ts': str(payload.get('ts', now.isoformat()))[:40],
        'createdAt': now.isoformat(),
        'expiresAt': int(time.time()) + 90 * 86400,
    }
    for key in ('topic', 'service', 'network', 'source', 'reason'):
        if payload.get(key):
            item[key] = str(payload.get(key))[:120]
    try:
        analytics_table.put_item(Item=item)
    except Exception as exc:
        print('ANALYTICS_ERROR', str(exc))
    return respond(200, {'ok': True})


def handle_cv_request(payload, origin):
    email = str(payload.get('email', '')).strip()
    name = str(payload.get('name', '')).strip()
    if not EMAIL_RE.match(email) or len(email) > 200:
        return respond(400, {'ok': False, 'errors': {'email': 'invalid_email'}})
    entry_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc)
    created_at = now.isoformat()
    created_at_hcm = now.astimezone(timezone(timedelta(hours=7))).strftime('%d %b %Y, %H:%M (UTC+7)')
    message = str(payload.get('message', 'Requested 1-page CV + case studies pack')).strip()[:2000]
    item = {
        'id': entry_id,
        'kind': 'cv_request',
        'name': name or 'CV request',
        'email': email,
        'message': message,
        'topic': 'cv_request',
        'createdAt': created_at,
        'source': origin or 'unknown',
        'ref': str(payload.get('ref', payload.get('utm_source', '') or payload.get('utm_source') or ''))[:120],
    }
    for key in ('utm_source', 'utm_medium', 'utm_campaign', 'ref', 'page'):
        if payload.get(key):
            item[key] = str(payload.get(key))[:120]
    try:
        table.put_item(Item=item)
    except Exception as exc:
        print('CV_STORAGE_ERROR', str(exc))
        return respond(500, {'ok': False, 'error': 'storage_failed'})

    email_sent = False
    email_error = ''
    email_message_id = ''
    try:
        details = {'Type': 'CV + case studies request'}
        if payload.get('utm_source') or payload.get('ref'):
            details['Attribution'] = f"{payload.get('utm_source', '')} {payload.get('utm_campaign', '')} {payload.get('ref', '')}".strip()
        resp = send_email(
            RECIPIENT,
            f"CV request from {email} via tungnd.tech",
            render_email_text(name or 'CV request', email, message, entry_id, created_at_hcm, origin, details, badge='CV request'),
            render_email_html(name or 'CV request', email, message, entry_id, created_at_hcm, origin, details, badge='CV request'),
            reply_to=email,
        )
        email_sent = True
        email_message_id = resp.get('MessageId', '')
    except Exception as exc:
        email_error = str(exc)[:300]
        print('CV_EMAIL_ERROR', entry_id, email_error)

    auto_reply_sent = False
    auto_reply_error = ''
    try:
        send_email(
            email,
            'Your CV pack — Tung Nguyen (tungnd.tech)',
            render_auto_reply_text(name, 'cv_request'),
            render_auto_reply_html(name, 'cv_request'),
            reply_to=RECIPIENT,
        )
        auto_reply_sent = True
    except Exception as exc:
        auto_reply_error = str(exc)[:300]
        print('CV_AUTOREPLY_ERROR', entry_id, auto_reply_error)

    try:
        table.update_item(
            Key={'id': entry_id},
            UpdateExpression='SET emailSent = :s, emailError = :e, emailMessageId = :m, autoReplySent = :a, autoReplyError = :ar',
            ExpressionAttributeValues={
                ':s': email_sent, ':e': email_error, ':m': email_message_id,
                ':a': auto_reply_sent, ':ar': auto_reply_error,
            },
        )
    except Exception as exc:
        print('CV_UPDATE_ERROR', str(exc))
    return respond(200, {'ok': True, 'id': entry_id, 'emailSent': email_sent, 'autoReplySent': auto_reply_sent})


def handle_contact(payload, origin):
    name = str(payload.get('name', '')).strip()
    email = str(payload.get('email', '')).strip()
    message = str(payload.get('message', '')).strip()
    company = str(payload.get('company', '')).strip()

    if company:
        return respond(200, {'ok': True, 'spam': True})

    errors = {}
    if not name or len(name) > 120:
        errors['name'] = 'invalid_name'
    if not EMAIL_RE.match(email) or len(email) > 200:
        errors['email'] = 'invalid_email'
    if not message or len(message) > 5000:
        errors['message'] = 'invalid_message'
    if errors:
        return respond(400, {'ok': False, 'errors': errors})

    entry_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc)
    created_at = now.isoformat()
    created_at_hcm = now.astimezone(timezone(timedelta(hours=7))).strftime('%d %b %Y, %H:%M (UTC+7)')

    topic = str(payload.get('topic', '')).strip()[:40]
    preferred_date = str(payload.get('preferredDate', '')).strip()[:40]
    preferred_time = str(payload.get('preferredTime', '')).strip()[:20]
    service = str(payload.get('service', '')).strip()[:80]

    item = {
        'id': entry_id,
        'kind': 'contact',
        'name': name,
        'email': email,
        'message': message,
        'createdAt': created_at,
        'source': origin or 'unknown',
        'topic': topic,
        'preferredDate': preferred_date,
        'preferredTime': preferred_time,
        'service': service,
    }
    for key in ('utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref', 'page'):
        if payload.get(key):
            item[key] = str(payload.get(key))[:120]

    try:
        table.put_item(Item=item)
    except Exception as exc:
        print('CONTACT_STORAGE_ERROR', str(exc))
        return respond(500, {'ok': False, 'error': 'storage_failed'})

    details = {}
    if topic:
        details['Topic'] = TOPIC_LABELS.get(topic, topic)
    if preferred_date or preferred_time:
        details['Preferred call'] = ' '.join(filter(None, [preferred_date, preferred_time, '(UTC+7)']))
    if service:
        details['Service'] = service
    attribution_bits = [payload.get('utm_source'), payload.get('utm_medium'), payload.get('utm_campaign'), payload.get('ref')]
    attribution_str = ' / '.join([str(x) for x in attribution_bits if x])
    if attribution_str:
        details['Attribution'] = attribution_str

    badge = 'New enquiry'
    subject = f'New message from {name} via tungnd.tech'
    if topic == 'job':
        badge = 'Job opportunity'
        subject = f'Job opportunity from {name} via tungnd.tech'
    elif topic == 'call':
        badge = 'Call request'
        subject = f'Call booking request from {name} via tungnd.tech'
    elif topic == 'project':
        badge = 'Project enquiry'
        subject = f'Project enquiry from {name} via tungnd.tech'
    elif topic == 'audit':
        badge = 'Audit request'
        subject = f'AWS / architecture review request from {name} via tungnd.tech'

    email_sent = False
    email_error = ''
    email_message_id = ''
    try:
        resp = send_email(
            RECIPIENT,
            subject,
            render_email_text(name, email, message, entry_id, created_at_hcm, origin, details, badge),
            render_email_html(name, email, message, entry_id, created_at_hcm, origin, details, badge),
            reply_to=email,
        )
        email_sent = True
        email_message_id = resp.get('MessageId', '')
        print('CONTACT_EMAIL_SENT', entry_id, email_message_id)
    except Exception as exc:
        email_error = str(exc)[:300]
        print('CONTACT_EMAIL_ERROR', entry_id, email_error)

    auto_reply_sent = False
    auto_reply_error = ''
    try:
        send_email(
            email,
            'Thanks for reaching out — Tung Nguyen (tungnd.tech)',
            render_auto_reply_text(name, 'contact'),
            render_auto_reply_html(name, 'contact'),
            reply_to=RECIPIENT,
        )
        auto_reply_sent = True
    except Exception as exc:
        auto_reply_error = str(exc)[:300]
        print('CONTACT_AUTOREPLY_ERROR', entry_id, auto_reply_error)

    try:
        table.update_item(
            Key={'id': entry_id},
            UpdateExpression='SET emailSent = :s, emailError = :e, emailMessageId = :m, autoReplySent = :a, autoReplyError = :ar',
            ExpressionAttributeValues={
                ':s': email_sent, ':e': email_error, ':m': email_message_id,
                ':a': auto_reply_sent, ':ar': auto_reply_error,
            },
        )
    except Exception as exc:
        print('CONTACT_UPDATE_ERROR', str(exc))

    return respond(200, {'ok': True, 'id': entry_id, 'emailSent': email_sent, 'autoReplySent': auto_reply_sent})


def handler(event, context):
    method = (event.get('requestContext', {}).get('http', {}) or {}).get('method') or event.get('httpMethod', 'POST')
    headers = event.get('headers') or {}
    origin = get_header(headers, 'origin')

    if method == 'OPTIONS':
        return respond(204, {})
    if method != 'POST':
        return respond(405, {'ok': False, 'error': 'method_not_allowed'})

    try:
        raw = event.get('body') or '{}'
        if event.get('isBase64Encoded'):
            raw = base64.b64decode(raw).decode('utf-8')
        payload = json.loads(raw)
    except Exception:
        return respond(400, {'ok': False, 'error': 'invalid_json'})

    if not isinstance(payload, dict):
        return respond(400, {'ok': False, 'error': 'invalid_payload'})

    kind = str(payload.get('kind', 'contact') or 'contact').strip().lower()
    if kind == 'event':
        return handle_event(payload)
    if kind == 'cv_request':
        return handle_cv_request(payload, origin)
    return handle_contact(payload, origin)
