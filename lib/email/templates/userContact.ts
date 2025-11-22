export function userContactTemplate(name: string) {
    const logoUrl = process.env.EMAIL_LOGO_URL || "https://your-domain.com/assets/logo-final-2.png";
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You - Party Bus</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header with Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 30px 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <img src="${logoUrl}" alt="Party Bus Logo" style="max-width: 200px; height: auto; display: block; margin: 0 auto;" />
            </td>
          </tr>
          
          <!-- Success Message -->
          <tr>
            <td style="background-color: #d4edda; border-left: 4px solid #28a745; padding: 20px 40px; margin: 0;">
              <h1 style="margin: 0; color: #155724; font-size: 24px; font-weight: 700; line-height: 1.2;">✓ Message Received!</h1>
              <p style="margin: 10px 0 0 0; color: #155724; font-size: 16px; line-height: 1.5;">We've received your message and will respond shortly.</p>
            </td>
          </tr>
          
          <!-- Main Content -->
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">Dear <strong>${name}</strong>,</p>
              
              <p style="margin: 0 0 20px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                Thank you for reaching out to <strong>Party Bus</strong>. Your message has been successfully delivered to our support team, and we truly appreciate you taking the time to contact us.
              </p>
              
              <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                We strive to respond to all inquiries as quickly as possible, typically within 24 hours. One of our team members will review your message and get back to you shortly.
              </p>

              <!-- Information Box -->
              <div style="background-color: #f8f9fa; border-left: 4px solid #ff6b35; padding: 20px; border-radius: 4px; margin-bottom: 30px;">
                <p style="margin: 0 0 10px 0; color: #1a1a1a; font-size: 15px; font-weight: 600;">What happens next?</p>
                <ul style="margin: 0; padding-left: 20px; color: #666666; font-size: 14px; line-height: 1.8;">
                  <li>Our team will review your inquiry</li>
                  <li>We'll respond via email within 24 hours</li>
                  <li>If urgent, please call us directly</li>
                </ul>
              </div>
              
              <p style="margin: 30px 0 0 0; color: #333333; font-size: 16px; line-height: 1.6;">
                We look forward to assisting you and providing you with exceptional service!
              </p>
              
              <p style="margin: 20px 0 0 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Best regards,<br/>
                <strong style="color: #1a1a1a;">The Party Bus Team</strong>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #1a1a1a; padding: 25px 40px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0; color: #ffffff; font-size: 14px; line-height: 1.5;">© ${new Date().getFullYear()} Party Bus. All rights reserved.</p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">This is an automated confirmation email from Party Bus Customer Support.</p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;
  }
  