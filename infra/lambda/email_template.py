from html import escape
from urllib.parse import quote


def _safe_url(value):
    if isinstance(value, str) and (value.startswith('https://') or value.startswith('http://')):
        return escape(value)
    return ''


def render_email_text(name, email, message, entry_id, created_at_hcm, origin=''):
    lines = [
        'New message from tungnd.tech',
        '',
        f'Name:    {name}',
        f'Email:   {email}',
        f'Time:    {created_at_hcm}',
        '',
        'Message:',
        message,
        '',
        f'Message ID: {entry_id}',
    ]
    if origin:
        lines.append(f'Source:     {origin}')
    lines += ['', f'Reply directly to this email to answer {name}.']
    return '\n'.join(lines)


def render_email_html(name, email, message, entry_id, created_at_hcm, origin=''):
    safe_name = escape(name)
    safe_email = escape(email)
    safe_id = escape(entry_id)
    safe_time = escape(created_at_hcm)
    safe_origin = _safe_url(origin)
    message_html = escape(message).replace('\r\n', '\n').replace('\n', '<br>')
    reply_subject = quote(f'Re: New message from {name} via tungnd.tech')
    reply_href = f'mailto:{escape(email)}?subject={reply_subject}'
    preheader = escape(f'New message from {name} ({email}) — {message[:110]}')
    origin_row = ''
    if safe_origin:
        origin_row = (
            '<tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;">'
            '<span style="display:inline-block;min-width:84px;color:#2d2e5f;font-weight:700;">Source</span>'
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
                  <td align="right" style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;font-weight:700;color:#ffffff;opacity:0.9;">New enquiry</td>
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
                    <tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;"><span style="display:inline-block;min-width:84px;color:#2d2e5f;font-weight:700;">Received</span>{safe_time}</td></tr>
                    {origin_row}
                    <tr><td style="padding:3px 0;font-size:12px;color:#7a7e92;"><span style="display:inline-block;min-width:84px;color:#2d2e5f;font-weight:700;">Message ID</span>{safe_id}</td></tr>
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
