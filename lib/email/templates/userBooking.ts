export const userBookingTemplate = (
  fullName: string,
  reservationNumber: string,
  bookingData: Record<string, any>
) => `
<div style="font-family: Arial, sans-serif; color: #333;">
  <h2>Booking Confirmation</h2>
  <p>Dear ${fullName},</p>
  <p>Thank you for booking with Alpine Prestige Rides.</p>
  <p>Your reservation number is: <b>${reservationNumber}</b></p>

  <h3>Booking Details:</h3>
  <ul>
    <li><b>Pickup Location:</b> ${bookingData.pickupLocation || "-"}</li>
    <li><b>Dropoff Location:</b> ${bookingData.dropoffLocation || "-"}</li>
    <li><b>Date:</b> ${bookingData.date || "-"}</li>
    <li><b>Time:</b> ${bookingData.time || "-"}</li>
    <li><b>Vehicle:</b> ${bookingData.selectedVehicleName || bookingData.selectedVehicle || "-"}</li>
    <li><b>Passengers:</b> ${bookingData.passengers || 0}</li>
    <li><b>Luggage:</b> ${bookingData.luggage || 0}</li>
    <li><b>Flight Number:</b> ${bookingData.flightNumber || "-"}</li>
    <li><b>Special Notes:</b> ${bookingData.notes || "-"}</li>
    <li><b>Total Price:</b> ${bookingData.total_price || 0}</li>
  </ul>

  <p>We look forward to serving you. If you have any questions, please reply to this email.</p>
  <p>Best regards,<br/>Alpine Team</p>
</div>
`;
