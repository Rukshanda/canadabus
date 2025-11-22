export function adminContactTemplate({
    name,
    email,
    subject,
    message,
  }: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) {
    const logoUrl = process.env.EMAIL_LOGO_URL || "https://your-domain.com/assets/logo-final-2.png";
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission - Party Bus</title>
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
          
          <!-- Notification Badge -->
          <tr>
            <td style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px 40px; margin: 0;">
              <p style="margin: 0; color: #856404; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">🔔 New Contact Form Submission</p>
            </td>
          </tr>
          
          <!-- Main Content -->
          <tr>
            <td style="padding: 40px;">
              <h1 style="margin: 0 0 10px 0; color: #1a1a1a; font-size: 28px; font-weight: 700; line-height: 1.2;">Contact Form Inquiry</h1>
              <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.5;">A new message has been submitted through the Party Bus contact form.</p>
              
              <!-- Contact Information Card -->
              <div style="background-color: #f8f9fa; border-left: 4px solid #ff6b35; padding: 25px; margin-bottom: 25px; border-radius: 4px;">
                <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 20px; font-weight: 600;">Contact Information</h2>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                  <tr>
                    <td style="padding: 10px 0; color: #333333; font-size: 15px; font-weight: 500; width: 120px;">Name:</td>
                    <td style="padding: 10px 0; color: #1a1a1a; font-size: 15px; font-weight: 600;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #333333; font-size: 15px; font-weight: 500;">Email:</td>
                    <td style="padding: 10px 0; color: #1a1a1a; font-size: 15px;">
                      <a href="mailto:${email}" style="color: #ff6b35; text-decoration: none; font-weight: 500;">${email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #333333; font-size: 15px; font-weight: 500;">Subject:</td>
                    <td style="padding: 10px 0; color: #1a1a1a; font-size: 15px; font-weight: 600;">${subject}</td>
                  </tr>
                </table>
              </div>

              <!-- Message Section -->
              <div style="background-color: #ffffff; border: 1px solid #e9ecef; border-radius: 4px; padding: 25px; margin-bottom: 25px;">
                <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: 600;">Message</h2>
                <div style="background-color: #f8f9fa; padding: 20px; border-radius: 4px; border-left: 3px solid #dee2e6;">
                  <p style="margin: 0; color: #333333; font-size: 15px; line-height: 1.8; white-space: pre-wrap;">${message || "(No message provided)"}</p>
                </div>
              </div>

              <!-- Quick Action -->
              <div style="background-color: #e7f3ff; border: 1px solid #b3d9ff; border-radius: 4px; padding: 15px; margin-top: 25px;">
                <p style="margin: 0; color: #004085; font-size: 14px; line-height: 1.6;">
                  <strong>Quick Reply:</strong> Click the email address above to respond directly to this inquiry.
                </p>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #1a1a1a; padding: 25px 40px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0; color: #ffffff; font-size: 14px; line-height: 1.5;">© ${new Date().getFullYear()} Party Bus. All rights reserved.</p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">This email was generated automatically by the Party Bus Contact Portal.</p>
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
  