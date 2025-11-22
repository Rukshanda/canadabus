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
                <p style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: 2px;">${reservationNumber || bookingData.reservation_number || "-"}</p>
              </div>

              <!-- Booking Details -->
              <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 22px; font-weight: 600; border-bottom: 2px solid #e9ecef; padding-bottom: 10px;">Your Booking Details</h2>
              
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 30px;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Pickup Location:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.pickup_location || bookingData.pickupLocation || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Dropoff Location:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.dropoff_location || bookingData.dropoffLocation || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Trip Date:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.trip_date || bookingData.date || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Trip Time:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.trip_time || bookingData.time || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Vehicle Name:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.selected_vehicle_name || bookingData.selectedVehicleName || bookingData.selectedVehicle || "-"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ${bookingData.selected_vehicle_passengers ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Passengers:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.selected_vehicle_passengers}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_rating ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Rating:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.selected_vehicle_rating} ⭐</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_reviews ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Reviews:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.selected_vehicle_reviews} reviews</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_features ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%; vertical-align: top;">Features:</td>
                        <td style="color: #1a1a1a; font-size: 14px; text-align: right;">
                          ${(() => {
                            try {
                              const features = typeof bookingData.selected_vehicle_features === 'string' 
                                ? JSON.parse(bookingData.selected_vehicle_features) 
                                : bookingData.selected_vehicle_features;
                              return Array.isArray(features) ? features.join(', ') : features;
                            } catch {
                              return bookingData.selected_vehicle_features || '-';
                            }
                          })()}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_hourly_rate ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Hourly Rate:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">C$${Number(bookingData.selected_vehicle_hourly_rate).toFixed(2)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Duration:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">${bookingData.duration || 1} ${Number(bookingData.duration) === 1 ? 'hour' : 'hours'}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ${(bookingData.notes && bookingData.notes !== "") ? `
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
                ${bookingData.selected_vehicle_base_price ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Base Price:</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">C$${Number(bookingData.selected_vehicle_base_price).toFixed(2)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_gratuity ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">Gratuity (15%):</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">C$${Number(bookingData.selected_vehicle_gratuity).toFixed(2)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_gst ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 500; width: 40%;">GST (5%):</td>
                        <td style="color: #1a1a1a; font-size: 14px; font-weight: 600; text-align: right;">C$${Number(bookingData.selected_vehicle_gst).toFixed(2)}</td>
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
                        <td style="color: #ff6b35; font-size: 24px; font-weight: 700; text-align: right;">C$${bookingData.selected_vehicle_price || bookingData.total_price || bookingData.price || 0}</td>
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
