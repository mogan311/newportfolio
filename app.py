import os  # <-- CRITICAL: You need this to read Render environment variables
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import smtplib
from email.mime.text import MIMEText

BLOCKED_DOMAINS = {
    'tempmail.com', 'throwaway.email', 'mailinator.com', 'guerrillamail.com',
    'yopmail.com', 'sharklasers.com', 'trashmail.com', 'dispostable.com',
    'maildrop.cc', 'spam4.me', 'fakeinbox.com', 'temp-mail.org',
    '10minutemail.com', 'getnada.com', 'discard.email'
}

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/send-email', methods=['POST'])
def send_email():
    # 1. Get the data sent from script.js
    data = request.json
    name = data.get('user_name')
    email = data.get('user_email')
    phone = data.get('user_phone', 'N/A')
    subject = (data.get('subject') or '').strip()
    message = data.get('message')

    # Block disposable/spam domains
    domain = email.split('@')[-1].lower() if '@' in email else ''
    if not domain or domain in BLOCKED_DOMAINS:
        return jsonify({"status": "error", "message": "Invalid email domain."}), 400

    # 2. SECURELY GET CREDENTIALS FROM RENDER
    sender_email = os.environ.get('EMAIL_USER')
    app_password = os.environ.get('EMAIL_PASS')

    # Safety check
    if not sender_email or not app_password:
        print("Error: Missing email credentials in environment variables.")
        return jsonify({"status": "error", "message": "Server configuration error."}), 500

    # 3. Format the Email
    msg = MIMEText(f"Name: {name}\nEmail: {email}\nPhone: {phone}\nSubject: {subject or 'N/A'}\n\nMessage:\n{message}")
    msg['Subject'] = f"Portfolio: {subject}" if subject else f"New Portfolio Message from {name}"
    msg['From'] = sender_email
    msg['To'] = sender_email # You are sending it to yourself

    # 4. Connect to Gmail and Send
    try:
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(sender_email, app_password)
            server.send_message(msg)
        return jsonify({"status": "success", "message": "Email sent!"}), 200
    except Exception as e:
        print(f"SMTP Error: {e}")
        return jsonify({"status": "error", "message": "Failed to send email."}), 500

if __name__ == '__main__':
    # Runs the server locally on port 5000
    app.run(debug=True, port=5000)

