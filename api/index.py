from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

# Load variables from .env during development
load_dotenv()

app = FastAPI()

class ContactForm(BaseModel):
    name: str
    email: EmailStr
    message: str

@app.get("/")
async def root():
    return {"message": "Portfolio API is running. Check /api/health or use /api/contact."}

@app.post("/api/contact")
async def contact(form: ContactForm):
    # Email configuration
    sender_email = os.getenv("SENDER_EMAIL", "mithinreddy5704@gmail.com")
    receiver_email = "mithinreddy5704@gmail.com"
    smtp_password = os.getenv("SMTP_PASSWORD")

    if not smtp_password:
        # For development/demo without SMTP
        print(f"Contact form received: {form}")
        return {"status": "success", "message": "Form received (Demo mode)"}

    try:
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = receiver_email
        msg['Subject'] = f"New Portfolio Contact: {form.name}"

        body = f"Name: {form.name}\nEmail: {form.email}\n\nMessage:\n{form.message}"
        msg.attach(MIMEText(body, 'plain'))

        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(sender_email, smtp_password)
        server.send_message(msg)
        server.quit()

        return {"status": "success", "message": "Email sent successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health():
    return {"status": "ok"}
