"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import OrderPlacedSection from "@/components/order-placed-section";

// Prevent Next.js from pre-rendering this page
export const dynamic = "force-dynamic";

function BookingDetails() {
  const params = useSearchParams();
  const bookingId = params.get("bookingId");

  const { data, isLoading, error } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () =>
      fetch(`/api/booking-form?id=${bookingId}`).then((res) => res.json()),
    enabled: !!bookingId,
  });

  if (!bookingId) return <p>No bookingId in URL</p>;
  if (isLoading) return <p>Loading booking...</p>;
  if (error) return <p>Error loading booking</p>;
  if (!data?.booking) return <p>Booking not found</p>;

  return <OrderPlacedSection booking={data.booking} />;
}

export default function OrderPlacedPage() {
  return (
    <Suspense fallback={<p>Loading booking...</p>}>
      <BookingDetails />
    </Suspense>
  );
}
