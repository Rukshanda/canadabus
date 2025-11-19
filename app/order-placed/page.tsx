"use client";

import React, { useEffect, useState } from "react";
import OrderPlacedSection from "@/components/order-placed-section";
import axiosInstance from "@/lib/axios/axiosInstance";
import { usePaymentConfirmed, useSetPaymentConfirmed } from "@/store/booking-store";

export default function OrderPlacedPage() {
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true); // single loading state
  const [message, setMessage] = useState("Confirming Payment...");

  const paymentConfirmed = usePaymentConfirmed();
  const setPaymentConfirmed = useSetPaymentConfirmed();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reservationNumber = params.get("reservation_number");

    if (!reservationNumber) {
      setBooking(null);
      setLoading(false);
      return;
    }

    const processBooking = async () => {
      try {
        // Only confirm payment if not already done
        if (!paymentConfirmed) {
          setMessage("Confirming Payment...");
          await axiosInstance.post("/bookings", {
            action: "confirm-payment",
            reservationNumber,
            paymentStatus: "success",
          });
          setPaymentConfirmed(true);
        }

        // Fetch booking details
        setMessage("Loading Booking Details...");
        const bookingRes = await axiosInstance.post("/get-booking", {
          reservationNumber,
        });
        setBooking(bookingRes.data.booking);
      } catch (err) {
        console.error("Error processing booking:", err);
      } finally {
        setLoading(false);
      }
    };

    processBooking();
  }, [paymentConfirmed, setPaymentConfirmed]);

  // Full-screen loader
  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50">
        <div
          className={`w-16 h-16 border-4 border-gray-300 rounded-full animate-spin ${message === "Confirming Payment..."
            ? "border-t-blue-500"
            : "border-t-green-500"
            }`}
        ></div>
        <p className="text-gray-700 text-lg font-medium mt-4">{message}</p>
      </div>
    );
  }

  if (!booking) return <p>No booking found.</p>;

  return <OrderPlacedSection booking={booking} />;
}
