import html
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import formataddr

from fastapi import APIRouter, HTTPException

from app.models import Email
from app.secrets_ import CONTACT_EMAIL, GMAIL_APP_PASSWORD, GMAIL_EMAIL

router = APIRouter()


@router.post("/send-email")
async def send_email(request: Email):
    """Forward a contact-form message to the team inbox (CONTACT_EMAIL).

    The visitor's address goes in Reply-To, so replying from the inbox reaches them.
    The visitor is not CC'd, so the form can't be used to email arbitrary addresses.
    """
    sender = request.email.strip()
    if "@" not in sender or len(sender) > 254 or any(c in sender for c in "\r\n,;"):
        raise HTTPException(status_code=422, detail="Enter a valid email address.")

    subject = " ".join(request.subject.split())[:150] or "(no subject)"
    body = html.escape(request.body[:10000]).replace("\n", "<br>")

    message = MIMEMultipart()
    message["From"] = formataddr(("UTUX website", GMAIL_EMAIL))
    message["To"] = CONTACT_EMAIL
    message["Reply-To"] = sender
    message["Subject"] = f"utux.ca: {subject}"
    message.attach(MIMEText(f"""
    <html><body>
      <p><strong>From:</strong> {html.escape(sender)}</p>
      <p><strong>Subject:</strong> {html.escape(subject)}</p>
      <hr>
      <p>{body}</p>
      <hr>
      <p style="color:#666">Sent from the contact form on utux.ca. Reply to this email to answer the sender.</p>
    </body></html>
    """, "html"))

    try:
        with smtplib.SMTP("smtp.gmail.com", 587, timeout=20) as server:
            server.starttls()
            server.login(GMAIL_EMAIL, GMAIL_APP_PASSWORD)
            server.sendmail(GMAIL_EMAIL, [CONTACT_EMAIL], message.as_string())
    except Exception as e:
        print("send_email failed:", repr(e))
        raise HTTPException(status_code=502, detail="The message could not be sent.")

    return {"message": "Email sent successfully"}
