import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";
import { bookings } from "@/db/schema/bookings";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { reservationNumber } = await req.json();

    if (!reservationNumber) {
      return NextResponse.json(
        { message: "Reservation number is required" },
        { status: 400 }
      );
    }

    const bookingData = await db
      .select()
      .from(bookings)
      .where(eq(bookings.reservation_number, reservationNumber));

    if (!bookingData || bookingData.length === 0) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Booking fetched successfully",
      booking: bookingData[0],
    });
  } catch (err) {
    console.error("GET Booking API error:", err);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
