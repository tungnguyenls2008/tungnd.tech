import json
import os
import re
import uuid
from datetime import datetime, timezone, timedelta

import boto3

from email_template import render_email_html, render_email_text

TABLE_NAME = os.environ.get('TABLE_NAME', 'tungnd-contact')
SENDER = os.environ.get('SES_SENDER', 'Tung Nguyen <hello@tungnd.tech>')
RECIPIENT = os.environ.get('SES_RECIPIENT', 'tungnguyenls2008@gmail.com')
ALLOWED = [o.strip() for o in os.environ.get('ALLOWED_ORIGINS', '').split(',') if o.strip()]

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table(TABLE_NAME)
ses = boto3.client('sesv2')

EMAIL_RE = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]{2,}$')


def get_header(headers, name):
    for key, value in (headers or {}).items():
        if key.lower() == name.lower():
            return value
    return ''


def respond(status, body, origin=''):
    # CORS headers are added by the Lambda Function URL (configured AllowOrigins);
    # adding them here too would duplicate Access-Control-Allow-Origin.
    return {'statusCode': status, 'headers': {'Content-Type': 'application/json'}, 'body': json.dumps(body)}


def handler(event, context):
    method = (event.get('requestContext', {}).get('http', {}) or {}).get('method') or event.get('httpMethod', 'POST')
    headers = event.get('headers') or {}
    origin = get_header(headers, 'origin')

    if method == 'OPTIONS':
        return respond(204, {}, origin)
    if method != 'POST':
        return respond(405, {'ok': False, 'error': 'method_not_allowed'}, origin)

    try:
        payload = json.loads(event.get('body') or '{}')
        if event.get('isBase64Encoded'):
            import base64
            payload = json.loads(base64.b64decode(event['body']).decode('utf-8'))
    except Exception:
        return respond(400, {'ok': False, 'error': 'invalid_json'}, origin)

    name = str(payload.get('name', '')).strip()
    email = str(payload.get('email', '')).strip()
    message = str(payload.get('message', '')).strip()
    company = str(payload.get('company', '')).strip()

    # Honeypot: bots fill hidden "company" field.
    if company:
        return respond(200, {'ok': True, 'spam': True}, origin)

    errors = {}
    if not name or len(name) > 120:
        errors['name'] = 'invalid_name'
    if not EMAIL_RE.match(email) or len(email) > 200:
        errors['email'] = 'invalid_email'
    if not message or len(message) > 5000:
        errors['message'] = 'invalid_message'
    if errors:
        return respond(400, {'ok': False, 'errors': errors}, origin)

    entry_id = str(uuid.uuid4())
    now_utc = datetime.now(timezone.utc)
    created_at = now_utc.isoformat()
    created_at_hcm = now_utc.astimezone(timezone(timedelta(hours=7))).strftime('%d %b %Y, %H:%M (UTC+7)')
    item = {
        'id': entry_id,
        'name': name,
        'email': email,
        'message': message,
        'createdAt': created_at,
        'source': origin or 'unknown',
    }

    try:
        table.put_item(Item=item)
    except Exception as exc:
        print('CONTACT_STORAGE_ERROR', str(exc))
        return respond(500, {'ok': False, 'error': 'storage_failed', 'detail': str(exc)[:200]}, origin)

    email_sent = False
    email_error = ''
    email_message_id = ''
    try:
        resp = ses.send_email(
            FromEmailAddress=SENDER,
            Destination={'ToAddresses': [RECIPIENT]},
            ReplyToAddresses=[email],
            Content={
                'Simple': {
                    'Subject': {'Data': f'New message from {name} via tungnd.tech', 'Charset': 'UTF-8'},
                    'Body': {
                        'Text': {
                            'Data': render_email_text(name, email, message, entry_id, created_at_hcm, origin),
                            'Charset': 'UTF-8',
                        },
                        'Html': {
                            'Data': render_email_html(name, email, message, entry_id, created_at_hcm, origin),
                            'Charset': 'UTF-8',
                        },
                    },
                }
            },
        )
        email_sent = True
        email_message_id = resp.get('MessageId', '')
        print('CONTACT_EMAIL_SENT', entry_id, email_message_id)
    except Exception as exc:
        email_error = str(exc)[:300]
        print('CONTACT_EMAIL_ERROR', entry_id, email_error)

    try:
        table.update_item(
            Key={'id': entry_id},
            UpdateExpression='SET emailSent = :s, emailError = :e, emailMessageId = :m',
            ExpressionAttributeValues={':s': email_sent, ':e': email_error, ':m': email_message_id},
        )
    except Exception as exc:
        print('CONTACT_UPDATE_ERROR', str(exc))

    return respond(200, {'ok': True, 'id': entry_id, 'emailSent': email_sent}, origin)
