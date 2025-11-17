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
}) => `
<div style="font-family: Arial, sans-serif; color: #333;">
  <h2>New Booking Received</h2>
  <p><b>Reservation Number:</b> ${reservationNumber}</p>
  <p><b>Customer Name:</b> ${fullName}</p>
  <p><b>Email:</b> ${email}</p>

  <h3>Booking Details:</h3>
  <table style="border-collapse: collapse; width: 100%;">
    <tr>
      <th style="border: 1px solid #ccc; padding: 8px; text-align: left;">Field</th>
      <th style="border: 1px solid #ccc; padding: 8px; text-align: left;">Value</th>
    </tr>
    <tr>
      <td>Pickup Location</td>
      <td>${bookingData.pickupLocation || "-"}</td>
    </tr>
    <tr>
      <td>Dropoff Location</td>
      <td>${bookingData.dropoffLocation || "-"}</td>
    </tr>
    <tr>
      <td>Date</td>
      <td>${bookingData.date || "-"}</td>
    </tr>
    <tr>
      <td>Time</td>
      <td>${bookingData.time || "-"}</td>
    </tr>
    <tr>
      <td>Vehicle</td>
      <td>${bookingData.selectedVehicleName || bookingData.selectedVehicle || "-"}</td>
    </tr>
    <tr>
      <td>Passengers</td>
      <td>${bookingData.passengers || 0}</td>
    </tr>
    <tr>
      <td>Luggage</td>
      <td>${bookingData.luggage || 0}</td>
    </tr>
    <tr>
      <td>Flight Number</td>
      <td>${bookingData.flightNumber || "-"}</td>
    </tr>
    <tr>
      <td>Notes</td>
      <td>${bookingData.notes || "-"}</td>
    </tr>
    <tr>
      <td>Total Price</td>
      <td>${bookingData.total_price || 0}</td>
    </tr>
  </table>
</div>
`;
