// app/api/bookings/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";
import { bookings } from "@/db/schema/bookings";
import { BookingEmailService } from "@/lib/email/bookingEmailService";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { action, bookingData, reservationNumber, paymentStatus } = await req.json();

    // ----------------------
    // CREATE BOOKING
    // ----------------------
    if (action === "create") {
      const reservation = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

      const sanitizedBookingData = {
        ...bookingData,
        duration: Number(bookingData.duration || 1),
        selected_vehicle_price: bookingData.selectedBus?.price ?? 0,
        selected_vehicle_name: bookingData.selectedBus?.name ?? "",
        selected_vehicle_image: bookingData.selectedBus?.image ?? "",
      };

      const [createdBooking] = await db.insert(bookings).values({
        ...sanitizedBookingData,
        reservation_number: reservation,
        booking_confirmed: "pending",
      }).returning();

      return NextResponse.json({
        message: "Booking created. Awaiting payment",
        booking: createdBooking,
      });
    }

    // ----------------------
    // CONFIRM PAYMENT
    // ----------------------
    if (action === "confirm-payment") {
      if (!reservationNumber) {
        return NextResponse.json({ message: "Missing reservation number" }, { status: 400 });
      }

      if (paymentStatus !== "success") {
        return NextResponse.json({ message: "Payment failed. No email sent." });
      }

      const [updatedBooking] = await db.update(bookings)
        .set({ 
          booking_confirmed: "confirmed",
          payment_status: "success",
        })
        .where(eq(bookings.reservation_number, reservationNumber))
        .returning();

      if (!updatedBooking) {
        return NextResponse.json({ message: "Booking not found" }, { status: 404 });
      }

      // Send confirmation email, but don't break flow if it fails
      try {
        await BookingEmailService.sendBookingEmail({
          fullName: updatedBooking.full_name!,
          email: updatedBooking.email!,
          reservationNumber: updatedBooking.reservation_number!,
          bookingData: updatedBooking,
        });
      } catch (err) {
        console.error("Failed to send booking email:", err);
      }

      return NextResponse.json({
        message: "Payment confirmed and emails sent",
        booking: updatedBooking,
      });
    }

    return NextResponse.json({ message: "Invalid action" }, { status: 400 });

  } catch (err) {
    console.error("Booking API error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
