"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import OrderPlacedSection from "@/components/order-placed-section";

export default function OrderPlacedPage() {
  const params = useSearchParams();
  const bookingId = params.get("bookingId");

  const { data, isLoading } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () =>
      fetch(`/api/booking-form?id=${bookingId}`).then((res) => res.json()),
    enabled: !!bookingId,
  });

  if (!bookingId) return <p>No bookingId in URL</p>;
  if (isLoading) return <p>Loading booking...</p>;
  if (!data?.booking) return <p>Booking not found</p>;

  return <OrderPlacedSection booking={data.booking} />;
}
