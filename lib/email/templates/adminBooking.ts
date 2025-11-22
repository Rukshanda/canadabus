export const adminBookingTemplate = ({
  fullName,
  email,
  reservationNumber,
  bookingData,
}: {
  fullName: string;
  email: string;
  reservationNumber: string;
  bookingData: Record<string, any>;
}) => {
  const logoUrl = process.env.EMAIL_LOGO_URL || "https://your-domain.com/assets/logo-final-2.png";
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Booking - Party Bus</title>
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
          
          <!-- Main Content -->
          <tr>
            <td style="padding: 40px;">
              <h1 style="margin: 0 0 10px 0; color: #1a1a1a; font-size: 28px; font-weight: 700; line-height: 1.2;">New Booking Received</h1>
              <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.5;">A new booking has been completed on Party Bus platform.</p>
              
              <!-- Customer Information Card -->
              <div style="background-color: #f8f9fa; border-left: 4px solid #ff6b35; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <h2 style="margin: 0 0 15px 0; color: #1a1a1a; font-size: 20px; font-weight: 600;">Customer Information</h2>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                  <tr>
                    <td style="padding: 8px 0; color: #333333; font-size: 15px;"><strong>Reservation Number:</strong></td>
                    <td style="padding: 8px 0; color: #1a1a1a; font-size: 15px; font-weight: 600; text-align: right;">${reservationNumber}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #333333; font-size: 15px;"><strong>Customer Name:</strong></td>
                    <td style="padding: 8px 0; color: #1a1a1a; font-size: 15px; text-align: right;">${fullName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #333333; font-size: 15px;"><strong>Email:</strong></td>
                    <td style="padding: 8px 0; color: #1a1a1a; font-size: 15px; text-align: right;"><a href="mailto:${email}" style="color: #ff6b35; text-decoration: none;">${email}</a></td>
                  </tr>
                </table>
              </div>

              <!-- Booking Details -->
              <h2 style="margin: 0 0 20px 0; color: #1a1a1a; font-size: 22px; font-weight: 600; border-bottom: 2px solid #e9ecef; padding-bottom: 10px;">Booking Details</h2>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse;">
                <tr style="background-color: #f8f9fa;">
                  <th style="border: 1px solid #dee2e6; padding: 12px; text-align: left; color: #1a1a1a; font-weight: 600; font-size: 14px;">Field</th>
                  <th style="border: 1px solid #dee2e6; padding: 12px; text-align: left; color: #1a1a1a; font-weight: 600; font-size: 14px;">Value</th>
                </tr>
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Reservation Number</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px; font-weight: 600;">${reservationNumber || bookingData.reservation_number || "-"}</td>
                </tr>
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Pickup Location</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.pickup_location || bookingData.pickupLocation || "-"}</td>
                </tr>
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Dropoff Location</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.dropoff_location || bookingData.dropoffLocation || "-"}</td>
                </tr>
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Trip Date</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.trip_date || bookingData.date || "-"}</td>
                </tr>
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Trip Time</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.trip_time || bookingData.time || "-"}</td>
                </tr>
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Vehicle Name</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px; font-weight: 600;">${bookingData.selected_vehicle_name || bookingData.selectedVehicleName || bookingData.selectedVehicle || "-"}</td>
                </tr>
                ${bookingData.selected_vehicle_passengers ? `
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Passengers</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.selected_vehicle_passengers}</td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_rating ? `
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Rating</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.selected_vehicle_rating} ⭐</td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_reviews ? `
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Reviews</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.selected_vehicle_reviews} reviews</td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_features ? `
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Features</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">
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
                ` : ''}
                ${bookingData.selected_vehicle_hourly_rate ? `
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Hourly Rate</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">C$${Number(bookingData.selected_vehicle_hourly_rate).toFixed(2)}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Duration</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.duration || 1} ${Number(bookingData.duration) === 1 ? 'hour' : 'hours'}</td>
                </tr>
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Phone Number</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.phone_number || bookingData.phoneNumber || "-"}</td>
                </tr>
                ${(bookingData.notes && bookingData.notes !== "") ? `
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Notes</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">${bookingData.notes}</td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_base_price ? `
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Base Price</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">C$${Number(bookingData.selected_vehicle_base_price).toFixed(2)}</td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_gratuity ? `
                <tr>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">Gratuity (15%)</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">C$${Number(bookingData.selected_vehicle_gratuity).toFixed(2)}</td>
                </tr>
                ` : ''}
                ${bookingData.selected_vehicle_gst ? `
                <tr style="background-color: #f8f9fa;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #333333; font-size: 14px; font-weight: 500;">GST (5%)</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 14px;">C$${Number(bookingData.selected_vehicle_gst).toFixed(2)}</td>
                </tr>
                ` : ''}
                <tr style="background-color: #fff3e0; border-top: 2px solid #ff6b35;">
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #1a1a1a; font-size: 16px; font-weight: 700;">Total Price</td>
                  <td style="border: 1px solid #dee2e6; padding: 12px; color: #ff6b35; font-size: 16px; font-weight: 700;">C$${bookingData.selected_vehicle_price || bookingData.total_price || bookingData.price || 0}</td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #1a1a1a; padding: 25px 40px; text-align: center; border-radius: 0 0 8px 8px;">
              <p style="margin: 0; color: #ffffff; font-size: 14px; line-height: 1.5;">© ${new Date().getFullYear()} Party Bus. All rights reserved.</p>
              <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px;">This is an automated notification email.</p>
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
