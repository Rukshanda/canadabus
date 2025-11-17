"use client";

import { useRouter } from 'next/navigation';
import BookingCard from "./booking-card";
import { BusType } from "@/lib/schemas/booking-schema";
import { getBusRate } from '@/lib/constants/bus-rates';

const bookingData: BusType[] = [
  {
    id: 3,
    image: "/assets/home/car-3.png",
    title: "Party Bus",
    passengers: 20,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: getBusRate("Party Bus", 20)?.hourlyRate ?? 0,
  },
  {
    id: 2,
    image: "/assets/home/car-2.png",
    title: "Party Bus",
    passengers: 25,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: getBusRate("Party Bus", 25)?.hourlyRate ?? 0,
  },
  {
    id: 4,
    image: "/assets/home/car-3.png",
    title: "Shuttle Bus",
    passengers: 30,
    rating: 5,
    reviews: 156,
    features: ["Comfortable Seating", "Air Conditioning", "Professional Driver", "Safety Equipment"],
    hourlyRate: getBusRate("Shuttle Bus", 30)?.hourlyRate ?? 0,
  },
  {
    id: 1,
    image: "/assets/home/car-1.png",
    title: "Party Bus",
    passengers: 35,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: getBusRate("Party Bus", 35)?.hourlyRate ?? 0,
  },
];

const BookingCardsSection = () => {
  const router = useRouter();

  const handleSelectBus = (bus: BusType) => {
    router.push(`/booking-form`);
  };

  return (
    <section className="py-16 bg-gray-50 font-barlow">
      <div className="container mx-auto px-4 md:px-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bookingData.map((item) => (
            <BookingCard key={item.id} {...item} onSelect={() => handleSelectBus(item)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingCardsSection;
