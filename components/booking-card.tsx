"use client";

import { useState } from "react";
import { Tag, Star, Users } from "lucide-react";
import Image from "next/image";
import { useBookingStore, busRates } from "@/lib/store/useBookingStore";

interface BookingCardProps {
  id: number;
  image: string;
  title: string;
  passengers: number;
  rating: number;
  reviews: number;
  features: string[];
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
  onSelect,
}: BookingCardProps) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const duration = useBookingStore((state) => state.duration);
  const setSelectedBus = useBookingStore((state) => state.setSelectedBus);

  // Find the correct bus rate based on title + passengers
  const rateEntry = busRates.find(
    (b) => b.title === title && b.passengers === passengers
  );

  const basePrice = (rateEntry?.hourlyRate || 0) * duration;
  const gratuity = basePrice * 0.15;
  const gst = basePrice * 0.05;
  const total = basePrice + gratuity + gst;

  const handleSelect = async () => {
    setLoading(true);

    // Update Zustand store
    setSelectedBus({
      id,
      image,
      title,
      passengers,
      rating,
      reviews,
      features,
    });

    if (onSelect) {
      // Optional delay for UX
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSelect();
    }

    setLoading(false);
  };

  return (
    <div className="border rounded-light overflow-hidden shadow-sm bg-white hover:shadow-custom transition-all duration-300 font-barlow">
      <div className="relative w-full h-56 md:h-60">
        <Image src={image} alt={title} fill className="object-contain" />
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

        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="flex items-center text-sm mt-3 border w-full justify-between px-4 py-4 rounded-light bg-[#DDDDDD] transition"
        >
          <div className="flex items-center gap-2 text-text-accent font-barlow-condensed text-lg">
            <Tag size={14} className="text-secondary-accent" /> Price Breakdown
          </div>
          <p className="text-secondary-accent font-barlow-condensed text-lg font-semibold">
            ${total.toFixed(0)}
          </p>
        </button>

        {showBreakdown && (
          <div className="border rounded-light p-4 mt-3 bg-input-background font-barlow-condensed text-lg">
            <div className="flex justify-between font-medium mb-2">
              <p className="flex items-center gap-1 text-lg text-text-accent">
                <Tag size={14} /> Price Breakdown
              </p>
              <p className="font-semibold text-secondary-accent">
                ${total.toFixed(0)}
              </p>
            </div>
            <div className="flex justify-between text-base text-text-accent">
              <p>Base Price</p>
              <p>${basePrice.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-base text-text-accent">
              <p>Gratuity (15%)</p>
              <p>${gratuity.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-base text-text-accent">
              <p>GST (5%)</p>
              <p>${gst.toFixed(2)}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleSelect}
          disabled={loading}
          className="w-full bg-primary-accent text-secondary-accent font-barlow-condensed text-2xl px-4 py-4 rounded-light font-semibold transition flex justify-center items-center gap-2"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            "SELECT BUS"
          )}
        </button>
      </div>
    </div>
  );
};

export default BookingCard;
