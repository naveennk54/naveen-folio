'use server';

import { z } from 'zod';
import { filterContactFormInquiries } from '@/ai/flows/filter-contact-form-inquiries';
import { contactFormSchema } from '@/lib/types';
import fs from 'fs/promises';
import path from 'path';
import nodemailer from 'nodemailer';

type ContactFormState = {
  success: boolean;
  message: string;
  analysis?: {
    isRelevant: boolean;
    urgency: 'high' | 'medium' | 'low';
    reason: string;
  };
};

export async function handleContactSubmit(
  data: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const validation = contactFormSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      message: 'Invalid form data. Please check your inputs.',
    };
  }

  const { name, email, message } = validation.data;

  try {
    const analysis = await filterContactFormInquiries({
      inquiry: message,
    });

    const newInquiry = {
      name,
      email,
      message,
      analysis,
      submittedAt: new Date().toISOString(),
    };

    // Save to JSON file
    const dataDirPath = path.join(process.cwd(), 'src', 'data');
    const filePath = path.join(dataDirPath, 'inquiries.json');

    try {
      await fs.mkdir(dataDirPath, { recursive: true });
      let inquiries = [];
      try {
        const fileContent = await fs.readFile(filePath, 'utf-8');
        inquiries = JSON.parse(fileContent);
      } catch (error: any) {
        // If file doesn't exist or is empty, it's fine, we'll create it.
        if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) {
          throw error;
        }
      }
      inquiries.push(newInquiry);
      await fs.writeFile(filePath, JSON.stringify(inquiries, null, 2));
    } catch (error) {
       console.error('Error saving inquiry to file:', error);
      // We can still try to send the email even if file saving fails
    }

    // Send email
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Naveen's Folio" <${process.env.SMTP_FROM_EMAIL}>`,
        to: process.env.SMTP_TO_EMAIL, // Your email address
        subject: `New Contact Form Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nAI Analysis:\nRelevance: ${analysis.isRelevant}\nUrgency: ${analysis.urgency}\nReason: ${analysis.reason}`,
        html: `
          <h3>New Inquiry from your Portfolio</h3>
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> <a href="mailto:${email}">${email}</a></p>
          <hr>
          <h4>Message:</h4>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <h4>AI Analysis:</h4>
          <ul>
            <li><b>Relevance:</b> ${analysis.isRelevant ? 'Yes' : 'No'}</li>
            <li><b>Urgency:</b> ${analysis.urgency}</li>
            <li><b>Reason:</b> ${analysis.reason}</li>
          </ul>
        `,
      });
    } catch (error) {
       console.error('Error sending email:', error);
       // Return a user-friendly error if email fails
        return {
          success: false,
          message: 'Your message was processed, but there was an error sending the notification email.',
        };
    }


    return {
      success: true,
      message: 'Thank you for your message! The AI assistant has processed your inquiry.',
      analysis,
    };
  } catch (error) {
    console.error('Error filtering inquiry:', error);
    return {
      success: false,
      message: 'An error occurred while processing your request. Please try again later.',
    };
  }
}
