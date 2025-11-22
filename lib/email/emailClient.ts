import nodemailer from "nodemailer";

export const emailClient = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.hostinger.com",  
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS,     
  },
});


export async function sendEmail({
    to,
    subject,
    html,
  }: {
    to: string;
    subject: string;
    html: string;
  }) {
    await emailClient.sendMail({
      from: `"Party Bus" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
  }
  
