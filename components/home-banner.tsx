"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from 'next/navigation';
import { MapPin, Clock } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Script from "next/script";
import GoogleAutocomplete from "./google-autocomplete";
import { useBookingFormHandler } from "@/hooks/useBookingForm";

const HomeBanner: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    pickupLocation,
    dropoffLocation,
    duration,
    setPickupLocation,
    setDropoffLocation,
    setDuration,
    validateForm,
  } = useBookingFormHandler();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleBookNow = () => {
    const validation = validateForm();

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setLoading(true);
    setTimeout(() => {
      router.push("/select-bus");
    }, 500);
  };

  // Memoize hour options
  const hourOptions = useMemo(
    () => Array.from({ length: 10 }, (_, i) => i + 1),
    []
  );

  return (
    <>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_API_KEY}&libraries=places`}
        strategy="beforeInteractive"
      />

      <section className="relative w-full h-full md:min-h-[120vh] flex items-center justify-center text-white font-barlow-condensed overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/home/home-bg.png')" }}
        />
        <div className="absolute inset-0 bg-secondary-accent/50" />

        <div className="relative z-10 container mx-auto px-6 md:px-20 pt-35 pb-20 flex flex-col gap-5">
          {/* Title & Description */}
          <div className="w-full md:w-1/2 text-center md:text-left flex flex-col gap-5 items-center md:items-start">
            <div className="w-full md:w-1/2">
              <h1 className="text-white text-10xl md:text-12xl font-semibold leading-20 md:leading-100 tracking-tight-large">
                <span className="text-primary-accent"> EDMONTON'S </span>
                <span className="block md:hidden">PREMIER LUXURY TRANSPORT</span>
                <span className="hidden md:block">PREMIER LUXURY TRANSPORTATION</span>
              </h1>
            </div>
            <p className="mt-4 text-base md:text-2xl text-gray-200 leading-[28.8px] tracking-tight-small font-medium">
              WITH OVER 20 YEARS OF EXPERIENCE SERVING ALBERTA AND THE SURROUNDING REGION, WE
              SPECIALIZE IN UNFORGETTABLE TRAVEL FOR WEDDINGS, GRADUATIONS, CORPORATE EVENTS, NIGHTS
              OUT, AND AIRPORT TRANSFERS.
            </p>
          </div>

          {/* === Booking Bar (Desktop) === */}
          <div className="hidden md:flex bg-white backdrop-blur-sm rounded-light mt-8 py-4 px-8 items-center gap-4 shadow-lg">
            {/* Pickup */}
            <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-text-accent" />
                <div className="flex items-end justify-between w-full">
                  <div className="w-full">
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Pickup Location
                    </label>
                    <GoogleAutocomplete
                      value={pickupLocation}
                      onChange={setPickupLocation}
                      placeholder="Enter Location"
                      onError={() => setErrors((prev) => ({ ...prev, pickupLocation: "" }))}
                      className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0"
                    />
                    {errors.pickupLocation && (
                      <p className="text-red-500 text-xs mt-1">{errors.pickupLocation}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Drop-off */}
            <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-text-accent" />
                <div className="flex items-end justify-between w-full">
                  <div className="w-full">
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Drop-off Location
                    </label>
                    <GoogleAutocomplete
                      value={dropoffLocation}
                      onChange={setDropoffLocation}
                      placeholder="Enter Location"
                      onError={() => setErrors((prev) => ({ ...prev, dropoffLocation: "" }))}
                      className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0"
                    />
                    {errors.dropoffLocation && (
                      <p className="text-red-500 text-xs mt-1">{errors.dropoffLocation}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <Clock className="w-8 h-8 text-text-accent" />
                <div className="w-full">
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Duration
                  </label>
                  <Select
                    value={duration?.toString() || ""}
                    onValueChange={(val) => setDuration(Number(val))}
                  >
                    <SelectTrigger className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none w-full justify-between">
                      <SelectValue placeholder="Select hours" />
                    </SelectTrigger>
                    <SelectContent>
                      {hourOptions.map((hour) => (
                        <SelectItem key={hour} value={`${hour}`}>
                          {hour} hour{hour > 1 ? "s" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.duration && (
                    <p className="text-red-500 text-xs mt-1">{errors.duration}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={handleBookNow}
              disabled={loading}
              className={`bg-secondary-accent text-white font-bold text-xl md:text-2xl rounded-light px-3 py-2 w-[355px] h-[79px] flex items-center justify-center gap-2 transition ${loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
                }`}
            >
              {loading ? "Loading..." : "BOOK NOW"}
            </button>
          </div>

          {/* === Booking Bar (Mobile) === */}
          <section className="md:hidden w-full bg-white py-6">
            <div className="container mx-auto px-6 flex flex-col gap-4">
              {/* Pickup */}
              <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-full bg-white">
                <div className="flex items-end gap-2 w-full">
                  <MapPin className="w-8 h-8 text-text-accent" />
                  <div className="flex items-end justify-between w-full">
                    <div className="w-full">
                      <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                        Pickup Location
                      </label>
                      <GoogleAutocomplete
                        value={pickupLocation}
                        onChange={setPickupLocation}
                        placeholder="Enter Location"
                        onError={() => setErrors((prev) => ({ ...prev, pickupLocation: "" }))}
                        className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none"
                      />
                      {errors.pickupLocation && (
                        <p className="text-red-500 text-xs mt-1">{errors.pickupLocation}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Drop-off */}
              <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-full bg-white">
                <div className="flex items-end gap-2 w-full">
                  <MapPin className="w-8 h-8 text-text-accent" />
                  <div className="flex items-end justify-between w-full">
                    <div className="w-full">
                      <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                        Drop-off Location
                      </label>
                      <GoogleAutocomplete
                        value={dropoffLocation}
                        onChange={setDropoffLocation}
                        placeholder="Enter Location"
                        onError={() => setErrors((prev) => ({ ...prev, dropoffLocation: "" }))}
                        className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none"
                      />
                      {errors.dropoffLocation && (
                        <p className="text-red-500 text-xs mt-1">{errors.dropoffLocation}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div className="flex items-end gap-2 w-full border border-border-accent rounded-light px-3 py-2 bg-white">
                <Clock className="w-8 h-8 text-text-accent" />
                <div className="flex-1">
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Duration
                  </label>
                  <Select
                    value={duration?.toString() || ""}
                    onValueChange={(val) => setDuration(Number(val))}
                  >
                    <SelectTrigger className="w-full text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none justify-between">
                      <SelectValue placeholder="Select hours" />
                    </SelectTrigger>
                    <SelectContent>
                      {hourOptions.map((hour) => (
                        <SelectItem key={hour} value={`${hour}`}>
                          {hour} hour{hour > 1 ? "s" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.duration && (
                    <p className="text-red-500 text-xs mt-1">{errors.duration}</p>
                  )}
                </div>
              </div>

              {/* Search Button */}
              <button
                onClick={handleBookNow}
                disabled={loading}
                className={`bg-primary-accent text-secondary-accent font-bold text-xl md:text-2xl rounded-light font-barlow-condensed px-3 py-2 h-[70px] flex items-center justify-center gap-2 transition ${loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
                  }`}
              >
                {loading ? "Loading..." : "SEARCH"}
              </button>
            </div>
          </section>
        </div>
      </section>
    </>
  );
};

export default HomeBanner;
