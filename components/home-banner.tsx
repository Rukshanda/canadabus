"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useBookingStore } from "@/lib/store/useBookingStore"; // Zustand store
import Script from "next/script";
import GoogleAutocomplete from "./google-autocomplete";

const HomeBanner: React.FC = () => {
  const router = useRouter();
  const {
    pickupLocation,
    dropoffLocation,
    duration,
    setPickupLocation,
    setDropoffLocation,
    setDuration,
  } = useBookingStore();

  const [loading, setLoading] = useState(false); // loading state for button

  const handleBookNow = () => {
    if (!pickupLocation || !dropoffLocation || !duration) {
      alert("Please fill all fields before proceeding.");
      return;
    }

    setLoading(true); // start loading
    setTimeout(() => {
      router.push("/booking"); // simulate smooth UX
    }, 500); // 0.5s delay for visual feedback
  };

  return (
    <>
      {/* Load Google Places API */}
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_API_KEY}&libraries=places`}
        strategy="beforeInteractive"
      />

      {/* === HERO SECTION === */}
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
                  <div>
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Pickup Location
                    </label>
                    <GoogleAutocomplete
                      value={pickupLocation}
                      onChange={setPickupLocation}
                      placeholder="Enter Location"
                      className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Drop-off */}
            <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-text-accent" />
                <div className="flex items-end justify-between w-full">
                  <div>
                    <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                      Drop-off Location
                    </label>
                    <GoogleAutocomplete
                      value={dropoffLocation}
                      onChange={setDropoffLocation}
                      placeholder="Enter Location"
                      className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0"
                    />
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
                  {/* Duration */}
                  <Select
                    value={duration?.toString() || ""} // convert number to string for Select
                    onValueChange={(val) => setDuration(Number(val))} // convert string back to number
                  >
                    <SelectTrigger className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none w-full justify-between">
                      <SelectValue placeholder="Select hours" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 10 }, (_, i) => (
                        <SelectItem key={i + 1} value={`${i + 1}`}>
                          {" "}
                          {/* keep value as string */}
                          {i + 1} hour{i + 1 > 1 ? "s" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={handleBookNow}
              disabled={loading}
              className={`bg-secondary-accent text-white font-bold text-xl md:text-2xl rounded-light px-3 py-2 w-[355px] h-[79px] flex items-center justify-center gap-2 ${
                loading ? "opacity-70 cursor-not-allowed" : ""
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
                    <div>
                      <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                        Pickup Location
                      </label>
                      <Input
                        placeholder="Barcelona Airport"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Drop-off */}
              <div className="flex items-center justify-between border border-border-accent rounded-light px-3 py-2 w-full bg-white">
                <div className="flex items-end gap-2 w-full">
                  <MapPin className="w-8 h-8 text-text-accent" />
                  <div className="flex items-end justify-between w-full">
                    <div>
                      <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                        Drop-off Location
                      </label>
                      <Input
                        placeholder="Barcelona Airport"
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none"
                      />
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
                    value={duration?.toString() || ""} // convert number to string for Select
                    onValueChange={(val) => setDuration(Number(val))} // convert string back to number
                  >
                    <SelectTrigger className="w-full text-base md:text-xl font-semibold text-secondary-accent tracking-tight border-0 bg-transparent focus:ring-0 focus-visible:ring-0 p-0 shadow-none justify-between">
                      <SelectValue placeholder="Select hours" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 10 }, (_, i) => (
                        <SelectItem key={i + 1} value={`${i + 1}`}>
                          {i + 1} hour{i + 1 > 1 ? "s" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Search Button */}
              <button
                onClick={handleBookNow}
                disabled={loading}
                className={`bg-primary-accent text-secondary-accent font-bold text-xl md:text-2xl rounded-light font-barlow-condensed px-3 py-2 h-[70px] flex items-center justify-center gap-2 ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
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
