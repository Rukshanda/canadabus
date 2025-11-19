"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Tag, Star, Users, Loader } from "lucide-react";
import { useBookingStep1, useBookingStep2 } from "@/store/booking-store";
import { calculatePrice } from "@/lib/utils/price-calculator";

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

// Sample booking data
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

// Bus Card
const BusCard = ({ bus }: { bus: BusData }) => {
  const router = useRouter();
  const { duration } = useBookingStep1();
  const { setSelectedBus } = useBookingStep2();
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const pricing = calculatePrice(bus.hourlyRate, duration);

  const handleSelect = () => {
    setLoading(true);
    setTimeout(() => {
      setSelectedBus(bus, duration);
      router.push("/passenger-details");
    }, 500);
  };

  return (
    <div className="border rounded-light overflow-hidden shadow-sm bg-white hover:shadow-custom transition-all duration-300 font-barlow">
      <div className="relative w-full h-56 md:h-60">
        <Image src={bus.image} alt={bus.title} fill className="object-contain" />
      </div>

      <div className="p-5 space-y-4">
        <h3 className="text-3xl font-bold text-secondary-accent uppercase font-barlow-condensed">
          {bus.title}
        </h3>

        <div className="flex items-center gap-12 text-sm text-text-accent">
          <p className="flex items-center gap-1">
            <Star size={14} className="text-secondary-accent" /> {bus.rating} ({bus.reviews} Reviews)
          </p>
          <p className="flex items-center gap-1">
            <Users size={14} className="text-secondary-accent" /> {bus.passengers} Passengers
          </p>
        </div>

        <ul className="text-sm text-text-accent space-y-1 grid grid-cols-1 md:grid-cols-2 px-4">
          {bus.features.map((feature, index) => (
            <li key={index} className="list-disc marker:text-secondary-accent">{feature}</li>
          ))}
        </ul>

        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="flex items-center text-sm mt-3 border w-full justify-between px-4 py-4 rounded-light bg-[#DDDDDD] transition"
        >
          <div className="flex items-center gap-2 text-text-accent font-barlow-condensed text-lg">
            <Tag size={14} className="text-secondary-accent" /> Price Breakdown
          </div>
          <p className="text-secondary-accent font-barlow-condensed text-lg font-semibold">
            ${pricing.total.toFixed(0)}
          </p>
        </button>

        {showBreakdown && (
          <div className="border rounded-light p-4 mt-3 bg-input-background font-barlow-condensed text-lg">
            <div className="flex justify-between font-medium mb-2">
              <p className="flex items-center gap-1 text-lg text-text-accent">
                <Tag size={14} /> Price Breakdown
              </p>
              <p className="font-semibold text-secondary-accent">
                ${pricing.total.toFixed(0)}
              </p>
            </div>

            <div className="flex justify-between text-base text-text-accent">
              <p>Base Price</p>
              <p>${pricing.basePrice.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-base text-text-accent">
              <p>Gratuity (15%)</p>
              <p>${pricing.gratuity.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-base text-text-accent">
              <p>GST (5%)</p>
              <p>${pricing.gst.toFixed(2)}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleSelect}
          disabled={loading}
          className="w-full bg-primary-accent text-secondary-accent font-barlow-condensed text-2xl p-4 rounded-light font-semibold transition flex justify-center items-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader className="h-6 w-6 animate-spin" /> : "SELECT BUS"}
        </button>
      </div>
    </div>
  );
};

// Select Bus Page
const SelectBusPage = () => {
  return (
    <section className="py-16 bg-gray-50 font-barlow">
      <div className="container mx-auto px-4 md:px-16">
        <h2 className="text-4xl font-bold text-secondary-accent mb-8">Select Your Bus</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bookingData.map((bus) => (
            <BusCard key={bus.id} bus={bus} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectBusPage;
