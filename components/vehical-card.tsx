"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Tag, Star, Users } from "lucide-react";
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

interface VehicalCardProps {
  bus: BusData;
  onBookNow: () => void;
  className?: string;
}

const VehicalCard: React.FC<VehicalCardProps> = ({ bus, onBookNow, className }) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const duration = 1; // Default duration for fleet page
  
  // Safety check for bus data
  if (!bus || !bus.hourlyRate) {
    return null;
  }
  
  const pricing = calculatePrice(bus.hourlyRate, duration);

  return (
    <div className={`border rounded-light overflow-hidden shadow-sm bg-white hover:shadow-custom transition-all duration-300 font-barlow ${className || ""}`}>
      {/* Vehicle Image */}
      <div className="relative w-full h-[200px] sm:h-[240px] lg:h-[280px]">
        <Image src={bus.image} alt={bus.title} fill className="object-contain" />
      </div>

      <div className="p-4 sm:p-5 space-y-3 sm:space-y-4">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-secondary-accent uppercase font-barlow-condensed">
          {bus.title}
        </h3>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-8 text-xs sm:text-sm text-text-accent">
          <p className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary-accent" /> 
            <span>{bus.rating} ({bus.reviews} Reviews)</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary-accent" /> 
            <span>{bus.passengers} Passengers</span>
          </p>
        </div>

        <ul className="text-xs sm:text-sm text-text-accent space-y-1 grid grid-cols-1 sm:grid-cols-2 px-2 sm:px-4">
          {bus.features.map((feature, index) => (
            <li key={index} className="list-disc marker:text-secondary-accent">{feature}</li>
          ))}
        </ul>

        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="flex items-center border w-full justify-between px-3 sm:px-4 py-3 sm:py-4 rounded-light bg-[#DDDDDD] transition text-sm sm:text-base"
        >
          <div className="flex items-center gap-2 text-text-accent font-barlow-condensed">
            <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary-accent" /> 
            <span>Price Breakdown</span>
          </div>
          <p className="text-secondary-accent font-barlow-condensed font-semibold text-sm sm:text-base">
            C${pricing.total.toFixed(0)}
          </p>
        </button>

        {showBreakdown && (
          <div className="border rounded-light p-3 sm:p-4 mt-3 bg-input-background font-barlow-condensed text-sm sm:text-base">
            <div className="flex justify-between font-medium mb-2">
              <p className="flex items-center gap-1.5 text-text-accent">
                <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> 
                <span>Price Breakdown</span>
              </p>
              <p className="font-semibold text-secondary-accent">
                C${pricing.total.toFixed(0)}
              </p>
            </div>

            <div className="flex justify-between text-xs sm:text-sm text-text-accent">
              <p>Base Price</p>
              <p>C${pricing.basePrice.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-xs sm:text-sm text-text-accent">
              <p>Gratuity (15%)</p>
              <p>C${pricing.gratuity.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-xs sm:text-sm text-text-accent">
              <p>GST (5%)</p>
              <p>C${pricing.gst.toFixed(2)}</p>
            </div>
          </div>
        )}

        <button
          onClick={onBookNow}
          className="w-full bg-primary-accent text-secondary-accent font-barlow-condensed text-lg sm:text-xl lg:text-2xl px-4 py-3 sm:py-4 rounded-light font-semibold transition flex justify-center items-center gap-2 hover:opacity-90"
        >
          BOOK NOW
        </button>
      </div>
    </div>
  );
};

export default VehicalCard;
