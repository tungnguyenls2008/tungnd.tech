from html import escape
from urllib.parse import quote


def _safe_url(value):
    if isinstance(value, str) and (value.startswith('https://') or value.startswith('http://')):
        return escape(value)
    return ''


def _detail_rows(details):
    rows = []
    if isinstance(details, dict):
        for key, value in details.items():
            if value:
                rows.append({'label': str(key).replace('_', ' ').title(), 'value': str(value)})
    elif isinstance(details, list):
        for item in details:
            if isinstance(item, dict) and item.get('label') and item.get('value'):
                rows.append({'label': str(item['label']), 'value': str(item['value'])})
    return rows


def render_email_text(name, email, message, entry_id, created_at_hcm, origin='', details=None, badge='New enquiry'):
    lines = [
        'New message from tungnd.tech',
        '',
        f'Name:    {name}',
        f'Email:   {email}',
        f'Time:    {created_at_hcm}',
    ]
    for row in _detail_rows(details):
        lines.append(f"{row['label']}: {row['value']}")
    lines += ['', 'Message:', message, '', f'Message ID: {entry_id}']
    if origin:
        lines.append(f'Source:     {origin}')
    lines += ['', f'Reply directly to this email to answer {name}.']
    return '\n'.join(lines)


def render_email_html(name, email, message, entry_id, created_at_hcm, origin='', details=None, badge='New enquiry'):
    safe_name = escape(name)
    safe_email = escape(email)
    safe_id = escape(entry_id)
    safe_time = escape(created_at_hcm)
    safe_origin = _safe_url(origin)
    safe_badge = escape(badge)
    message_html = escape(message).replace('\r\n', '\n').replace('\n', '<br>')
    reply_subject = quote(f'Re: New message from {name} via tungnd.tech')
    reply_href = f'mailto:{escape(email)}?subject={reply_subject}'
    preheader = escape(f'New message from {name} ({email}) — {message[:110]}')

    detail_rows = _detail_rows(details)
    detail_html = ''
    for row in detail_rows:
        detail_html += (
            '<tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;">'
            f'<span style="display:inline-block;min-width:104px;color:#2d2e5f;font-weight:700;">{escape(row["label"])}</span>'
            f'{escape(row["value"])}</td></tr>'
        )
    origin_row = ''
    if safe_origin:
        origin_row = (
            '<tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;">'
            '<span style="display:inline-block;min-width:104px;color:#2d2e5f;font-weight:700;">Source</span>'
            f'<a href="{safe_origin}" style="color:#6b46c1;text-decoration:none;">{safe_origin}</a>'
            '</td></tr>'
        )

    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>New message from {safe_name} via tungnd.tech</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#2d2e5f;">
  <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:#f4f1ea;">{preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f1ea;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e7e2d6;box-shadow:0 12px 32px rgba(45,46,95,0.10);">
          <tr>
            <td style="padding:26px 32px 22px;background-color:#6b46c1;background-image:linear-gradient(135deg,#6b46c1 0%,#49c2df 58%,#2ec774 100%);">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:28px;line-height:1;color:#ffffff;">TungND</td>
                  <td align="right" style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;font-weight:700;color:#ffffff;opacity:0.9;">{safe_badge}</td>
                </tr>
              </table>
              <div style="margin-top:10px;font-size:13px;line-height:1.4;color:#ffffff;opacity:0.88;">Sent from the tungnd.tech contact form</div>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 32px 6px;">
              <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;font-weight:700;color:#8a8fa3;">From</div>
              <div style="margin:6px 0 2px;font-size:24px;line-height:1.25;font-weight:700;color:#2d2e5f;">{safe_name}</div>
              <a href="mailto:{safe_email}" style="font-size:14px;font-weight:600;color:#6b46c1;text-decoration:none;">{safe_email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 4px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f7f6fb;border-radius:12px;">
                <tr>
                  <td style="width:4px;background-color:#49c2df;border-radius:12px 0 0 12px;font-size:0;line-height:0;">&nbsp;</td>
                  <td style="padding:16px 20px;">
                    <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;font-weight:700;color:#8a8fa3;margin-bottom:8px;">Message</div>
                    <div style="font-size:15px;line-height:1.65;color:#2d2e5f;">{message_html}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 32px 10px;">
              <a href="{reply_href}" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#6b46c1;background-image:linear-gradient(135deg,#6b46c1,#49c2df);color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">Reply to {safe_name} &rarr;</a>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px 26px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #efebff;padding-top:0;">
                <tr><td style="padding:16px 0 0;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;"><span style="display:inline-block;min-width:104px;color:#2d2e5f;font-weight:700;">Received</span>{safe_time}</td></tr>
                    {detail_html}
                    {origin_row}
                    <tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;"><span style="display:inline-block;min-width:104px;color:#2d2e5f;font-weight:700;">Message ID</span>{safe_id}</td></tr>
                  </table>
                </td></tr>
                <tr><td style="padding:14px 0 0;font-size:12px;line-height:1.6;color:#8a8fa3;">Reply directly to this email to answer {safe_name}. Stored in <strong style="color:#2d2e5f;">DynamoDB</strong> (tungnd-contact) &middot; Notification by AWS SES.</td></tr>
              </table>
            </td>
          </tr>
        </table>
        <div style="margin-top:16px;font-size:11px;color:#8a8fa3;letter-spacing:0.04em;">tungnd.tech &middot; contact form notification</div>
      </td>
    </tr>
  </table>
</body>
</html>'''


def render_auto_reply_html(name, kind='contact'):
    safe_name = escape(name or 'there')
    is_cv = kind == 'cv_request'
    heading = 'Your CV pack is here' if is_cv else 'Thanks for reaching out!'
    intro = (
        'Thanks for your interest — here is my 1-page CV and case-study pack. '
        'If you want to talk through a role or project, just reply to this email or book a call.'
        if is_cv
        else "Thanks for your message — I've received it and will reply within one business day. "
        'In the meantime, here is my CV and portfolio.'
    )
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{heading}</title></head>
<body style="margin:0;padding:0;background-color:#f4f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#2d2e5f;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f1ea;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e7e2d6;">
        <tr><td style="padding:24px 32px;background-color:#6b46c1;background-image:linear-gradient(135deg,#6b46c1 0%,#49c2df 58%,#2ec774 100%);">
          <div style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:26px;color:#ffffff;">TungND</div>
          <div style="margin-top:6px;font-size:13px;color:#ffffff;opacity:.9;">Senior Web Developer &amp; Solution Architect</div>
        </td></tr>
        <tr><td style="padding:26px 32px;">
          <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#2d2e5f;">{heading}</h1>
          <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#4a4a6a;">Hi {safe_name}, {intro}</p>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px;">
            <tr><td style="padding-right:10px;">
              <a href="https://tungnd.tech/pdf/NGUYEN-DUC-TUNG.pdf" style="display:inline-block;padding:11px 20px;border-radius:999px;background-color:#6b46c1;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">Download CV (PDF) &rarr;</a>
            </td></tr>
          </table>
          <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#4a4a6a;">Explore more:</p>
          <ul style="margin:0 0 16px;padding-left:20px;font-size:14px;line-height:1.8;color:#6b46c1;">
            <li><a href="https://tungnd.tech/resume" style="color:#6b46c1;">ATS-friendly resume</a></li>
            <li><a href="https://tungnd.tech/services" style="color:#6b46c1;">Services &amp; engagement options</a></li>
            <li><a href="https://tungnd.tech/notes" style="color:#6b46c1;">Notes on AWS &amp; AI-augmented delivery</a></li>
            <li><a href="https://tungnd.tech/#contact" style="color:#6b46c1;">Book a 15-min call</a></li>
          </ul>
          <p style="margin:0;font-size:13px;line-height:1.6;color:#8a8fa3;">— Tung Nguyen<br><a href="mailto:tungnguyenls2008@gmail.com" style="color:#6b46c1;text-decoration:none;">tungnguyenls2008@gmail.com</a> &middot; <a href="https://tungnd.tech" style="color:#6b46c1;text-decoration:none;">tungnd.tech</a></p>
        </td></tr>
      </table>
      <div style="margin-top:14px;font-size:11px;color:#8a8fa3;">tungnd.tech &middot; automated reply</div>
    </td></tr>
  </table>
</body></html>'''


def render_auto_reply_text(name, kind='contact'):
    safe_name = name or 'there'
    if kind == 'cv_request':
        return (
            f'Hi {safe_name},\n\nThanks for your interest — here is my 1-page CV and case-study pack.\n'
            'Download CV (PDF): https://tungnd.tech/pdf/NGUYEN-DUC-TUNG.pdf\n'
            'ATS resume: https://tungnd.tech/resume\n'
            'Services: https://tungnd.tech/services\n'
            'Book a call: https://tungnd.tech/#contact\n\n'
            '— Tung Nguyen\ntungnguyenls2008@gmail.com · https://tungnd.tech'
        )
    return (
        f'Hi {safe_name},\n\nThanks for your message — I have received it and will reply within one business day.\n'
        'In the meantime: CV https://tungnd.tech/pdf/NGUYEN-DUC-TUNG.pdf · https://tungnd.tech\n\n'
        '— Tung Nguyen\ntungnguyenls2008@gmail.com · https://tungnd.tech'
    )
