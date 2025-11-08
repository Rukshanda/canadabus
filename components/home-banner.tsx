import React from "react";
import { MapPin, Clock } from "lucide-react";

const HomeBanner: React.FC = () => {
  return (
    <>
      {/* === HERO SECTION === */}
      <section className="relative w-full min-h-[100vh] flex items-center justify-center text-white font-barlow-condensed overflow-hidden">
        {/* 🔹 Flipped Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/home/home-bg.jpg')",
            transform: "scaleX(-1)", // only flips the background horizontally
          }}
        ></div>

        {/* 🔹 Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* 🔹 Main Container */}
        <div className="relative z-10 container mx-auto px-4 md:px-20">
          {/* === Text Section === */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-white text-5xl md:text-[100px] font-semibold leading-[50px] md:leading-[90.5px] tracking-[-2.5px]">
              <span className="text-primary-accent"> EDMONTON'S </span>
              {/* 🔹 Different word for mobile and desktop */}
              <span className="block md:hidden">PREMIER LUXURY TRANSPORT</span>
              <span className="hidden md:block">PREMIER LUXURY TRANSPORTATION</span>
            </h1>

            <p className="mt-4 text-base md:text-base text-gray-200 leading-[28.8px] tracking-[-0.5px] font-medium">
              WITH OVER 20 YEARS OF EXPERIENCE SERVING ALBERTA AND THE SURROUNDING REGION, WE
              SPECIALIZE IN UNFORGETTABLE TRAVEL FOR WEDDINGS, GRADUATIONS, CORPORATE EVENTS, NIGHTS
              OUT, AND AIRPORT TRANSFERS.
            </p>
          </div>

          {/* === Booking Bar (Desktop) === */}
          <div className="hidden md:flex bg-white backdrop-blur-sm rounded-[4px] mt-8 py-4 px-8 items-center gap-4 shadow-lg">
            {/* Pickup */}
            <div className="flex items-center border border-border-accent rounded-[4px] px-3 py-2 w-[355px] h-[79px] bg-white">
              <MapPin className="w-4 h-4 text-gray-500 mr-4" />
              <div>
                <label className="text-xs text-text-accent block">Pickup Location</label>
                <span className="text-lg font-semibold text-secondary-accent tracking-tight">
                  Barcelona Airport
                </span>
              </div>
            </div>

            {/* Drop-off */}
            <div className="flex items-center border border-border-accent rounded-[4px] px-3 py-2 w-[355px] h-[79px] bg-white">
              <MapPin className="w-4 h-4 text-gray-500 mr-4" />
              <div>
                <label className="text-xs text-text-accent block">Drop-off Location</label>
                <span className="text-lg font-semibold text-secondary-accent tracking-tight">
                  Barcelona Airport
                </span>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center border border-border-accent rounded-[4px] px-3 py-2 w-[355px] h-[79px] bg-white">
              <Clock className="w-4 h-4 text-gray-500 mr-4" />
              <div>
                <label className="text-xs text-text-accent block">Duration</label>
                <span className="text-lg font-semibold text-secondary-accent tracking-tight">
                  4 Hours
                </span>
              </div>
            </div>

            {/* Button (Desktop) */}
            <button className="bg-secondary-accent text-white font-bold rounded-[4px] px-3 py-2 w-[355px] h-[79px]">
              BOOK NOW
            </button>
          </div>
        </div>
      </section>

      {/* === Booking Bar (Mobile Only) === */}
      <section className="md:hidden w-full bg-white py-6">
        <div className="container mx-auto px-4 flex flex-col gap-4">
          {/* Pickup */}
          <div className="flex items-center border border-border-accent rounded-[4px] px-3 py-3 w-full bg-white shadow-sm">
            <MapPin className="w-5 h-5 text-gray-500 mr-4" />
            <div>
              <label className="text-xs text-text-accent block">Pickup Location</label>
              <span className="text-lg font-semibold text-secondary-accent tracking-tight">
                Barcelona Airport
              </span>
            </div>
          </div>

          {/* Drop-off */}
          <div className="flex items-center border border-border-accent rounded-[4px] px-3 py-3 w-full bg-white shadow-sm">
            <MapPin className="w-5 h-5 text-gray-500 mr-4" />
            <div>
              <label className="text-xs text-text-accent block">Drop-off Location</label>
              <span className="text-lg font-semibold text-secondary-accent tracking-tight">
                Barcelona Airport
              </span>
            </div>
          </div>

          {/* Duration */}
          <div className="flex items-center border border-border-accent rounded-[4px] px-3 py-3 w-full bg-white shadow-sm">
            <Clock className="w-5 h-5 text-gray-500 mr-4" />
            <div>
              <label className="text-xs text-text-accent block">Duration</label>
              <span className="text-lg font-semibold text-secondary-accent tracking-tight">
                4 Hours
              </span>
            </div>
          </div>

          {/* Button (Mobile) */}
          <button className="bg-primary-accent text-secondary-accent font-bold rounded-[4px] px-3 py-3 w-full shadow-md hover:bg-primary-accent/90 transition">
            SEARCH
          </button>
        </div>
      </section>
    </>
  );
};

export default HomeBanner;
