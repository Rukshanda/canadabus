"use client";

import React from "react";
import { useRouter } from "next/navigation";
import VehicalCard from "./vehical-card";

interface BusData {
  id: number;
  image: string;
  title: string;
  passengers: number;
  rating: number;
  reviews: number;
  features: string[];
  hourlyRate: number;
}

const FleetCardsSection = () => {
  const router = useRouter();
  
  // Same bus data as select-bus page
  const bookingData: BusData[] = [
    {
      id: 1,
      image: "/assets/home/car-3.png",
      title: "Party Bus",
      passengers: 20,
      rating: 5,
      reviews: 156,
      features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
      hourlyRate: 360,
    },
    {
      id: 2,
      image: "/assets/home/car-2.png",
      title: "Party Bus",
      passengers: 25,
      rating: 5,
      reviews: 156,
      features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
      hourlyRate: 450,
    },
    {
      id: 3,
      image: "/assets/home/car-3.png",
      title: "Shuttle Bus",
      passengers: 30,
      rating: 5,
      reviews: 156,
      features: ["Comfortable Seating", "Air Conditioning", "Professional Driver", "Safety Equipment"],
      hourlyRate: 288.75,
    },
    {
      id: 4,
      image: "/assets/home/car-1.png",
      title: "Party Bus",
      passengers: 35,
      rating: 5,
      reviews: 156,
      features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
      hourlyRate: 600,
    },
  ];

  const handleBookNow = () => {
    router.push("/");
  };

  return (
    <div className="flex justify-center items-center">
      <div className="container px-6 md:px-20 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {bookingData.map((bus) => (
            <VehicalCard
              key={bus.id}
              bus={bus}
              onBookNow={handleBookNow}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FleetCardsSection;
