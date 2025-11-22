"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Tag, Star, Users, Loader, ChevronLeft } from "lucide-react";
import { useBookingStep1, useBookingStep2 } from "@/store/booking-store";
import { calculatePrice } from "@/lib/utils/price-calculator";
import { bookingStep1Schema } from "@/lib/schemas/validation-schemas";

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
  const { pickupLocation, dropoffLocation, duration } = useBookingStep1();
  const { setSelectedBus } = useBookingStep2();
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const pricing = calculatePrice(bus.hourlyRate, duration);

  const handleSelect = () => {
    // Validate that we have required data before proceeding
    if (!pickupLocation || !dropoffLocation || !duration) {
      router.push("/");
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setSelectedBus(bus, duration);
      router.push("/passenger-details");
    }, 500);
  };

  return (
    <div className="border rounded-light overflow-hidden shadow-sm bg-white hover:shadow-custom transition-all duration-300 font-barlow">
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
          onClick={handleSelect}
          disabled={loading}
          className="w-full bg-primary-accent text-secondary-accent font-barlow-condensed text-lg sm:text-xl lg:text-2xl px-4 py-3 sm:py-4 rounded-light font-semibold transition flex justify-center items-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" /> : "BOOK BUS"}
        </button>
      </div>
    </div>
  );
};

// Select Bus Page
const SelectBusPage = () => {
  const router = useRouter();
  const { pickupLocation, dropoffLocation, duration } = useBookingStep1();

  // Protect route - redirect if required data is missing
  useEffect(() => {
    const validateAndRedirect = () => {
      const validationResult = bookingStep1Schema.safeParse({
        pickupLocation,
        dropoffLocation,
        date: new Date().toISOString().split("T")[0], // Default date for validation
        duration,
      });

      if (!validationResult.success || !pickupLocation || !dropoffLocation || !duration) {
        router.push("/");
      }
    };

    validateAndRedirect();
  }, [pickupLocation, dropoffLocation, duration, router]);

  // Show loading or redirect message while validating
  const isValid = pickupLocation && dropoffLocation && duration >= 1;
  
  if (!isValid) {
    return (
      <section className="py-16 bg-gray-50 font-barlow">
        <div className="container mx-auto px-4 md:px-16 text-center">
          <p className="text-lg text-gray-600">Redirecting to booking page...</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="pt-20 sm:pt-24 pb-8 sm:pb-12 lg:pb-16 bg-gray-50 font-barlow">
        <div className="container mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <button
              onClick={() => router.push("/")}
              type="button"
              className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base lg:text-lg font-semibold text-gray-900 hover:text-secondary-accent transition-all cursor-pointer py-2 px-3 sm:px-4 rounded-md hover:bg-gray-100 border border-transparent hover:border-gray-200 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-accent font-bold" strokeWidth={2.5} />
              <span className="font-barlow-condensed">Back</span>
            </button>
          </div>
          <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {bookingData.map((bus) => (
              <BusCard key={bus.id} bus={bus} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SelectBusPage;
