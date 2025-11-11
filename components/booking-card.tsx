"use client";
import { useState } from "react";
import { Tag, Star, Users } from "lucide-react";
import Image from "next/image";

interface BookingCardProps {
  image: string;
  title: string;
  passengers: string;
  price: number;
  rating: number;
  reviews: number;
  features: string[];
}

const BookingCard = ({
  image,
  title,
  passengers,
  price,
  rating,
  reviews,
  features,
}: BookingCardProps) => {
  const [showBreakdown, setShowBreakdown] = useState(false);

  const gratuity = price * 0.15;
  const gst = price * 0.05;
  const total = price + gratuity + gst;

  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white hover:shadow-md transition-all duration-300 font-barlow">
      {/* Image */}
      <div className="relative w-full h-56 md:h-60">
        <Image src={image} alt={title} fill className="object-contain" />
      </div>

      {/* Card Body */}
      <div className="p-5 space-y-4">
        <h3 className="text-3xl font-bold text-secondary-accent uppercase font-barlow-condensed">
          {title}
        </h3>

        {/* Rating + Passengers */}
        <div className="flex items-center gap-12 text-sm text-text-accent">
          <p className="flex items-center gap-1">
            <Star size={14} className="text-secondary-accent" /> {rating} (
            {reviews} Reviews)
          </p>
          <p className="flex items-center gap-1"> <Users size={14} className="text-secondary-accent"/> {passengers}</p>
        </div>

        {/* Features */}
        <ul className="text-sm text-text-accent space-y-1 grid grid-cols-1 md:grid-cols-2 px-4 ">
          {features.map((feature, index) => (
        <li key={index} className="list-disc marker:text-secondary-accent">{feature}</li>
          ))}
        </ul>

        {/* Price Breakdown Button */}
        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="flex items-center text-sm mt-3 border w-full justify-between px-4 py-4 rounded-lg bg-[#DDDDDD] transition"
        >
          <div className="flex items-center gap-2 text-[#777777] font-barlow-condensed text-lg">
            <Tag size={14} className="text-secondary-accent" /> Price Breakdown
            </div>
          <p className="text-secondary-accent font-barlow-condensed text-lg font-semibold">${total.toFixed(0)}</p>
        </button>

        {/* Dropdown Breakdown */}
        {showBreakdown && (
          <div className="border rounded-lg p-4 mt-3 bg-gray-50 font-barlow-condensed text-lg">
            <div className="flex justify-between font-medium mb-2">
              <p className="flex items-center gap-1 text-lg text-[#777777]">
                <Tag size={14} /> Price Breakdown
              </p>
              <p className="font-semibold text-secondary-accent">${total.toFixed(0)}</p>
            </div>
            <div className="border-t border-dashed border-gray-300 my-2"></div>

            <div className="flex justify-between text-base text-[#777777]">
              <p>Base Price</p>
              <p>${price}</p>
            </div>
            <div className="flex justify-between  text-base text-[#777777]">
              <p>Gratuity (15%)</p>
              <p>${gratuity.toFixed(0)}</p>
            </div>
            <div className="flex justify-between text-base text-[#777777]">
              <p>GST (5%)</p>
              <p>${gst.toFixed(0)}</p>
            </div>

            <div className="border-t border-dashed border-gray-300 my-2"></div>

            <div className="flex justify-between font-semibold text-gray-900">
              <p>Total</p>
              <p>${total.toFixed(0)}</p>
            </div>
          </div>
        )}

        {/* Select Button */}
        <div className="">
          <button className="w-full bg-primary-accent text-seondary-accent font-barlow-condensed text-2xl px-4 py-4 rounded-lg font-semibold hover:bg-[#b09046] transition">
            SELECT BUS
          </button>
        </div>

        {/* Price */}
       </div>
    </div>
  );
};

export default BookingCard;
