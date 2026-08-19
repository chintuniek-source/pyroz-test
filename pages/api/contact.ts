import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        const { name, email, subject, message } = req.body;

        // Basic server-side validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        if (!email.includes('@')) {
            return res.status(400).json({ message: 'Please provide a valid email address.' });
        }

        // Configure SMTP transporter from environment variables
        const host = process.env.SMTP_HOST || 'smtp.gmail.com';
        const port = parseInt(process.env.SMTP_PORT || '587', 10);
        const user = process.env.SMTP_USER;
        const pass = process.env.SMTP_PASSWORD;
        const toEmail = process.env.CONTACT_EMAIL || 'connect.pyroz@gmail.com';

        if (!user || !pass) {
            console.warn('SMTP credentials are not configured in environment variables.');
            // During local development, log the email submission details
            console.log('--- EMAIL MOCK SEND ---');
            console.log(`To: ${toEmail}`);
            console.log(`From: ${name} <${email}>`);
            console.log(`Subject: ${subject}`);
            console.log(`Message: ${message}`);
            console.log('-----------------------');
            return res.status(200).json({ 
                success: true, 
                message: 'Form submitted successfully! (SMTP credentials missing, message logged to terminal)' 
            });
        }

        const transporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: {
                user,
                pass,
            },
        });

        // Email structure
        const mailOptions = {
            from: `"PYROZ contact" <${user}>`,
            to: toEmail,
            replyTo: email, // Direct replies will go to the user's email
            subject: `Contact Form: ${subject}`,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; line-height: 1.5; color: #333;">
                    <h2 style="color: #d97706; margin-bottom: 20px;">New Contact Form Submission</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    <p><strong>Subject:</strong> ${subject}</p>
                    <hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />
                    <p><strong>Message:</strong></p>
                    <p style="white-space: pre-wrap; background-color: #f9f9f9; padding: 15px; border-radius: 8px; border: 1px solid #eee;">${message}</p>
                </div>
            `,
        };

        // Send email
        await transporter.sendMail(mailOptions);
        console.log(`Email successfully sent to ${toEmail}`);

        return res.status(200).json({ success: true, message: 'Your message has been sent successfully!' });
    } catch (error) {
        console.error('Contact API Error:', error);
        return res.status(500).json({ message: 'Something went wrong. Please try again later.' });
    }
}
