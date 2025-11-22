export const userBookingTemplate = (
  fullName: string,
  reservationNumber: string,
  bookingData: Record<string, any>
) => {
  const logoUrl = process.env.EMAIL_LOGO_URL || "https://your-domain.com/assets/logo-final-2.png";
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Confirmation - Party Bus</title>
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
              <h1 style="margin: 0; color: #155724; font-size: 24px; font-weight: 700; line-height: 1.2;">✓ Booking Confirmed!</h1>
              <p style="margin: 10px 0 0 0; color: #155724; font-size: 16px; line-height: 1.5;">Your reservation has been successfully processed.</p>
            </td>
          </tr>
          
          <!-- Main Content -->
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">Dear <strong>${fullName}</strong>,</p>
              <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.6;">Thank you for choosing <strong>Party Bus</strong> for your transportation needs. We're excited to serve you!</p>
              
              <!-- Reservation Number Highlight -->
              <div style="background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%); padding: 20px; border-radius: 6px; text-align: center; margin-bottom: 30px;">
                <p style="margin: 0 0 8px 0; color: #ffffff; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 1px;">Reservation Number</p>
                <p style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: 2px;">${reservationNumber}</p>
              </div>

              <!-- Booking Details -->
              <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 22px; font-weight: 600; border-bottom: 2px solid #e9ecef; padding-bottom: 10px;">Your Booking Details</h2>
              
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 30px;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Pickup Location:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.pickupLocation || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Dropoff Location:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.dropoffLocation || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Date:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.date || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Time:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.time || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Vehicle:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.selectedVehicleName || bookingData.selectedVehicle || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Passengers:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.passengers || 0}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Luggage:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.luggage || 0}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ${bookingData.flightNumber ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Flight Number:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.flightNumber}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.notes ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%; vertical-align: top;">Special Notes:</td>
                        <td style="color: #1a1a1a; font-size: 14px; text-align: right;">${bookingData.notes}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 16px 0; background-color: #fff3e0; border-radius: 4px; margin-top: 10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #1a1a1a; font-size: 18px; font-weight: 700; width: 40%;">Total Price:</td>
                        <td style="color: #ff6b35; font-size: 24px; font-weight: 700; text-align: right;">$${bookingData.total_price || 0}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Additional Information -->
              <div style="background-color: #f8f9fa; border-left: 4px solid #ff6b35; padding: 20px; border-radius: 4px; margin-top: 30px;">
                <p style="margin: 0 0 10px 0; color: #1a1a1a; font-size: 15px; font-weight: 600;">Important Information:</p>
                <p style="margin: 0; color: #666666; font-size: 14px; line-height: 1.6;">Please arrive at the pickup location 10 minutes before your scheduled time. If you have any questions or need to make changes to your booking, please reply to this email or contact our support team.</p>
              </div>
              
              <p style="margin: 30px 0 0 0; color: #333333; font-size: 16px; line-height: 1.6;">We look forward to providing you with an exceptional transportation experience!</p>
              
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
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">This is your booking confirmation. Please save this email for your records.</p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
};
