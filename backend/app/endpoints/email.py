from fastapi import APIRouter, HTTPException
from app.models import Email
from app.secrets_ import GMAIL_EMAIL, GMAIL_APP_PASSWORD
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

router = APIRouter()

@router.post("/send-email")
async def send_email(request: Email):
    # sends email to self containing info in the request
    try:
        # Create the email
        message = MIMEMultipart()
        message["From"] = GMAIL_EMAIL
        message["To"] = GMAIL_EMAIL  # Sender and receiver are the same
        message["CC"] = request.email  # Add CC to the sender's email
        message["Subject"] = f"utux.ca -- {request.subject}"
        
        # Email body with HTML formatting
        formatted_body = request.body.replace('\n', '<br>')
        email_body = f"""
        <html>
            <body>
                <p><strong>Sender Email:</strong></p>
                <p>{request.email}</p>
                <br><br>
                <p><strong>Message:</strong></p>
                <p>{formatted_body}</p>
            </body>
        </html>
        """

        message.attach(MIMEText(email_body, "html"))
        
        # Send the email using Gmail's SMTP server
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()  # Secure the connection
            server.login(GMAIL_EMAIL, GMAIL_APP_PASSWORD)
            
            # Send the email to both GMAIL_EMAIL and request.email (including CC recipients)
            server.sendmail(GMAIL_EMAIL, [GMAIL_EMAIL, request.email], message.as_string())

        # Return a success message
        return {"message": "Email sent successfully"}
    
    except Exception as e:
        # Handle errors and return an appropriate response
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")
