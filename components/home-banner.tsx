import React from "react";
import { MapPin, Clock, ChevronDown } from "lucide-react";

const HomeBanner: React.FC = () => {
  return (
    <>
      {/* === HERO SECTION === */}
      <section className="relative w-full h-full md:min-h-[120vh] flex items-center justify-center text-white font-barlow-condensed overflow-hidden">
        {/* 🔹 Flipped Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/home/home-bg.jpg')",
            transform: "scaleX(-1)", // only flips the background horizontally
          }}
        ></div>

        {/* 🔹 Dark Overlay */}
        <div className="absolute inset-0 bg-secondary-accent/50"></div>

        {/* 🔹 Main Container */}
        <div className="relative z-10 container mx-auto  px-6 md:px-20 py-10 md:py-5 flex flex-col gap-5">
          {/* === Text Section === */}
          <div className="w-full md:w-1/2 text-center md:text-left flex flex-col gap-5 items-center md:items-start">
            <div className="w-full md:w-1/2">
              <h1 className="text-white text-[80px] md:text-[120px] font-semibold leading-[80px] md:leading-[100.5px] tracking-[-2.5px]">
                <span className="text-primary-accent"> EDMONTON'S </span>
                {/* 🔹 Different word for mobile and desktop */}
                <span className="block md:hidden">PREMIER LUXURY TRANSPORT</span>
                <span className="hidden md:block">PREMIER LUXURY TRANSPORTATION</span>
              </h1>
            </div>

            <p className="mt-4 text-base md:text-2xl text-gray-200 leading-[28.8px] tracking-[-0.5px] font-medium">
              WITH OVER 20 YEARS OF EXPERIENCE SERVING ALBERTA AND THE SURROUNDING REGION, WE
              SPECIALIZE IN UNFORGETTABLE TRAVEL FOR WEDDINGS, GRADUATIONS, CORPORATE EVENTS, NIGHTS
              OUT, AND AIRPORT TRANSFERS.
            </p>
          </div>

          {/* === Booking Bar (Desktop) === */}

          <div className="hidden md:flex bg-white backdrop-blur-sm rounded-[4px] mt-8 py-4 px-8 items-center gap-4 shadow-lg">
            {/* Pickup */}
            <div className="flex items-center justify-between border border-border-accent rounded-[4px] px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-[#777777]" />
                <div className="flex items-end justify-between w-full">
          <div>
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <span className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight">
                    Barcelona Airport
                  </span>
                </div>
                 <ChevronDown className="w-6 h-6 text-[#777777]" />
                </div>
      
              </div>
             
            </div>

            {/* Drop-off */}
              <div className="flex items-center justify-between border border-border-accent rounded-[4px] px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-[#777777]" />
                <div className="flex items-end justify-between w-full">
          <div>
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <span className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight">
                    Barcelona Airport
                  </span>
                </div>
                 <ChevronDown className="w-6 h-6 text-[#777777]" />
                </div>
      
              </div>
             
            </div>

            {/* Duration */}
               <div className="flex items-center justify-between border border-border-accent rounded-[4px] px-3 py-2 w-[355px] h-[79px] bg-white">
              <div className="flex items-end gap-2 w-full">
                <Clock className="w-8 h-8 text-[#777777]" />
                <div className="flex items-end justify-between w-full">
          <div>
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <span className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight">
                    Barcelona Airport
                  </span>
                </div>
                 <ChevronDown className="w-6 h-6 text-[#777777]" />
                </div>
      
              </div>
             
            </div>

            {/* Button (Desktop) */}
            <button className="bg-secondary-accent text-white font-bold text-xl md:text-2xl rounded-[4px] px-3 py-2 w-[355px] h-[79px]">
              BOOK NOW
            </button>
          </div>
        </div>
      </section>

      {/* === Booking Bar (Mobile Only) === */}
      <section className="md:hidden w-full bg-white py-6">
        <div className="container mx-auto px-6 flex flex-col gap-4">
          {/* Pickup */}
            <div className="flex items-center justify-between border border-border-accent rounded-[4px] px-3 py-2 w-full bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-[#777777]" />
                <div className="flex items-end justify-between w-full">
          <div>
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <span className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight">
                    Barcelona Airport
                  </span>
                </div>
                 <ChevronDown className="w-6 h-6 text-[#777777]" />
                </div>
      
              </div>
             
            </div>

            {/* Drop-off */}
              <div className="flex items-center justify-between border border-border-accent rounded-[4px] px-3 py-2 w-full bg-white">
              <div className="flex items-end gap-2 w-full">
                <MapPin className="w-8 h-8 text-[#777777]" />
                <div className="flex items-end justify-between w-full">
          <div>
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <span className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight">
                    Barcelona Airport
                  </span>
                </div>
                 <ChevronDown className="w-6 h-6 text-[#777777]" />
                </div>
      
              </div>
             
            </div>

            {/* Duration */}
               <div className="flex items-center justify-between border border-border-accent rounded-[4px] px-3 py-2 w-full bg-white">
              <div className="flex items-end gap-2 w-full">
                <Clock className="w-8 h-8 text-[#777777]" />
                <div className="flex items-end justify-between w-full">
          <div>
                  <label className="text-sm md:text-base font-barlow-condensed text-text-accent block">
                    Pickup Location
                  </label>
                  <span className="text-base md:text-xl font-semibold text-secondary-accent tracking-tight">
                    Barcelona Airport
                  </span>
                </div>
                 <ChevronDown className="w-6 h-6 text-[#777777]" />
                </div>
      
              </div>
             
            </div>


          {/* Button (Mobile) */}
            <button className="bg-primary-accent text-secondary-accent font-bold text-xl md:text-2xl rounded-[4px] font-barlow-condensed px-3 py-2 h-[70px]">
            SEARCH
          </button>
        </div>
      </section>
    </>
  );
};

export default HomeBanner;
