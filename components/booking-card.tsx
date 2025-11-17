"use client";

import { useState } from "react";
import { Tag, Star, Users, Loader } from 'lucide-react';
import Image from "next/image";
import { useBookingStore } from "@/store/booking-store";
import { calculatePrice, PriceBreakdown } from "@/lib/utils/price-calculator";

interface BookingCardProps {
  id: number;
  image: string;
  title: string;
  passengers: number;
  rating: number;
  reviews: number;
  features: string[];
  hourlyRate: number;               // ✅ FIX: required for pricing + store
  onSelect?: () => void;
}

const BookingCard = ({
  id,
  image,
  title,
  passengers,
  rating,
  reviews,
  features,
  hourlyRate,
  onSelect,
}: BookingCardProps) => {

  const [showBreakdown, setShowBreakdown] = useState(false);
  const [loading, setLoading] = useState(false);

  // Store state
  const duration = useBookingStore((state) => state.duration);
  const setSelectedBus = useBookingStore((state) => state.setSelectedBus);

  // Pricing
  const pricing: PriceBreakdown = calculatePrice(hourlyRate, duration);

  const handleSelect = async () => {
    setLoading(true);

    // Save selected bus (with hourlyRate)
    setSelectedBus({
      id,
      image,
      title,
      passengers,
      rating,
      reviews,
      features,
      hourlyRate,
    });

    if (onSelect) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSelect();
    }

    setLoading(false);
  };

  return (
    <div className="border rounded-light overflow-hidden shadow-sm bg-white hover:shadow-custom transition-all duration-300 font-barlow">

      <div className="relative w-full h-56 md:h-60">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-contain" />
      </div>

      <div className="p-5 space-y-4">
        <h3 className="text-3xl font-bold text-secondary-accent uppercase font-barlow-condensed">
          {title}
        </h3>

        <div className="flex items-center gap-12 text-sm text-text-accent">
          <p className="flex items-center gap-1">
            <Star size={14} className="text-secondary-accent" /> {rating} ({reviews} Reviews)
          </p>
          <p className="flex items-center gap-1">
            <Users size={14} className="text-secondary-accent" /> {passengers} Passengers
          </p>
        </div>

        <ul className="text-sm text-text-accent space-y-1 grid grid-cols-1 md:grid-cols-2 px-4">
          {features.map((feature, index) => (
            <li key={index} className="list-disc marker:text-secondary-accent">
              {feature}
            </li>
          ))}
        </ul>

        {/* Price Breakdown Toggle */}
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

        {/* Price Breakdown Details */}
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

        {/* Select Bus Button */}
        <button
          onClick={handleSelect}
          disabled={loading}
          className="w-full bg-primary-accent text-secondary-accent font-barlow-condensed text-2xl p-4 rounded-light font-semibold transition flex justify-center items-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <Loader className="h-6 w-6 animate-spin" />
          ) : (
            "SELECT BUS"
          )}
        </button>
      </div>
    </div>
  );
};

export default BookingCard;
