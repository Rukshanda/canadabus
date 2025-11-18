"use client";

import { Plane } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

interface OrderPlacedSectionProps {
  booking: {
    selected_vehicle_price: string;
    reservation_number: string;
    selected_vehicle_image: string;
    id: string;
    full_name: string;
    email: string;
    pickup_location: string;
    dropoff_location: string;
    trip_date: string;
    trip_time: string;
    bus_image: string;
    total: string;
  };
}

const OrderPlacedSection: React.FC<OrderPlacedSectionProps> = ({ booking }) => {
  const router = useRouter(); 
  if (!booking)
    return <p className="text-center py-10">Loading booking details...</p>;

  console.log("Rendering OrderPlacedSection with booking:", booking);

  return (
    <div className="w-full flex flex-col items-center py-30 px-4 md:px-8">

      {/* Success Icon + User Name */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-primary-accent flex items-center justify-center">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="text-gray-500 text-sm">
          Great choice, {booking.full_name}
        </p>
      </div>

      {/* Heading */}
      <h1 className="text-2xl md:text-3xl font-semibold mt-4 text-center tracking-wide">
        YOUR RESERVATION IS CONFIRMED
      </h1>

      <p className="text-gray-500 text-center mt-1 text-sm md:text-base">
        We’ve sent a confirmation email to{" "}
        <span className="font-medium">{booking.email}</span>
      </p>

      {/* Main Container */}
      <div className="w-full max-w-5xl mt-10 bg-white rounded-lg grid grid-cols-1 md:grid-cols-2 shadow-lg">

        {/* Image First on Mobile */}
        <div className="order-1 md:order-2 w-full flex items-center justify-center bg-gray-50 p-6 md:p-10">
          <Image
            src={booking.selected_vehicle_image || ""}
            alt="Vehicle"
            width={420}
            height={260}
            className="w-full h-auto object-contain rounded-md"
          />
        </div>

        {/* Content Second on Mobile */}
        <div className="order-2 md:order-1 p-6 md:p-10">
          <h2 className="text-lg font-semibold">Your itinerary</h2>
          <p className="text-gray-500 text-sm mt-1">
            Reservation Number:{" "}
            <span className="font-medium">{booking.reservation_number}</span>
          </p>

          {/* Pickup */}
          <div className="mt-6">
            <div className="flex items-center gap-2">
              <Plane width={20} height={20} />
              <p className="font-semibold">Pickup</p>
            </div>
            <p className="text-secondary-accent mt-2 font-semibold">
              {booking.pickup_location}
            </p>
            <p className="text-gray-500 text-sm">
              {booking.trip_date} at {booking.trip_time}
            </p>
          </div>

          {/* Dropoff */}
          <div className="mt-8">
            <div className="flex items-center gap-2">
              <Plane width={20} height={20} />
              <p className="font-semibold">Dropoff</p>
            </div>
            <p className="text-secondary-accent mt-2 font-semibold">
              {booking.dropoff_location}
            </p>
            <p className="text-gray-500 text-sm">
              {booking.trip_date} at {booking.trip_time}
            </p>
          </div>

          {/* Total Price */}
          <div className="mt-8">
            <p className="text-gray-500 text-sm">Total Price</p>
            <p className="text-lg font-semibold">${booking.selected_vehicle_price}</p>
          </div>

          <button onClick={() => {
            router.push(`/order/${booking.reservation_number}`);
          }} className="mt-6 w-full md:w-auto bg-black text-white px-6 py-3 rounded-md font-medium cursor-pointer">
            View all details
          </button>
        </div>
      </div>

    </div>
  );
};

export default OrderPlacedSection;
