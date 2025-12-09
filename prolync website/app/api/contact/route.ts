import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// SMTP Configuration - Using environment variables
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '465');
const SMTP_USER = process.env.SMTP_USER || 'sathishj0423@gmail.com';
const SMTP_PASS = process.env.SMTP_PASS;

// Validate SMTP configuration on startup
if (!SMTP_PASS) {
  console.error('❌ SMTP_PASS environment variable is not set!');
  console.error('Please add SMTP_PASS to your .env.local file');
}

// Create transporter for Gmail SMTP
const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: true, // Use SSL
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export async function POST(request: NextRequest) {
  try {
    // Check if SMTP is configured
    if (!SMTP_PASS) {
      console.error('❌ SMTP not configured - missing SMTP_PASS');
      return NextResponse.json(
        { error: 'Email service not configured. Please contact administrator.' },
        { status: 500 }
      );
    }

    const { name, email, phone, organization, message } = await request.json();

    // Basic validation
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Phone validation (basic)
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400 }
      );
    }

    console.log('📧 Attempting to send emails via Gmail SMTP...');
    console.log(`SMTP Config: ${SMTP_USER} via ${SMTP_HOST}:${SMTP_PORT}`);

    // Email to company (contact@prolync.in)
    // Note: Sender must be the authenticated Gmail account (SMTP_USER)
    const companyMailOptions = {
      from: `"Prolync Contact Form" <${SMTP_USER}>`,
      to: 'contact@prolync.in',
      replyTo: email, // Set user's email as reply-to
      subject: 'New Contact Form Submission',
      html: `
        <h2>New Contact Form Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Organization:</strong> ${organization || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    // Auto-reply email to user
    const userMailOptions = {
      from: `"Prolync Team" <${SMTP_USER}>`,
      to: email,
      subject: 'Thank you for contacting Prolync',
      html: `
        <h2>Thank you for reaching out!</h2>
        <p>Hi ${name},</p>
        <p>Thank you for contacting Prolync. We received your message and our team will get back to you shortly.</p>
        <p><strong>Your submitted details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Phone:</strong> ${phone}</li>
          <li><strong>Organization:</strong> ${organization || 'Not provided'}</li>
        </ul>
        <p>Best regards,<br>
        Prolync Team<br>
        contact@prolync.in</p>
      `,
    };

    // Send both emails
    const infoCompany = await transporter.sendMail(companyMailOptions);
    console.log('✅ Company email sent:', infoCompany.messageId);

    const infoUser = await transporter.sendMail(userMailOptions);
    console.log('✅ User confirmation email sent:', infoUser.messageId);

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully! Check your email for confirmation.'
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('❌ Email sending error:', error);

    // Provide more specific error messages
    let errorMessage = 'Failed to send email. Please try again later.';

    if (error.code === 'EAUTH') {
      errorMessage = 'Email authentication failed. Please contact administrator.';
      console.error('🔑 Authentication Error - Check SMTP_PASS in .env.local');
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Could not connect to email server. Please try again.';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
