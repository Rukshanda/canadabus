"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import VehicalCard from "@/components/vehical-card";
import HeadingSection from "./heading-section";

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

const busItems: BusData[] = [
  {
    id: 1,
    image: "/assets/home/car-1.png",
    title: "Party Bus",
    passengers: 25,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: 360,
  },
  {
    id: 2,
    image: "/assets/home/car-2.png",
    title: "Party Bus",
    passengers: 20,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: 360,
  },
  {
    id: 3,
    image: "/assets/home/car-3.png",
    title: "Party Bus",
    passengers: 35,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: 600,
  },
  {
    id: 4,
    image: "/assets/home/car-1.png",
    title: "Party Bus",
    passengers: 25,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: 360,
  },
  {
    id: 5,
    image: "/assets/home/car-2.png",
    title: "Party Bus",
    passengers: 20,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: 360,
  },
  {
    id: 6,
    image: "/assets/home/car-3.png",
    title: "Party Bus",
    passengers: 35,
    rating: 5,
    reviews: 156,
    features: ["Dance Floor", "Premium Bar", "LED Light", "AUX/Bluetooth"],
    hourlyRate: 600,
  },
];

export default function HomeVehicalsSection() {
  const router = useRouter();
  const [emblaApi, setEmblaApi] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const handleBookNow = () => {
    router.push("/");
  };

  // Called whenever carousel changes
  const onSelect = (api: any) => {
    setSelectedIndex(api.selectedScrollSnap());
  };

  useEffect(() => {
    if (!emblaApi) return;
    // Set scroll snaps from Embla API
    setScrollSnaps(emblaApi.scrollSnapList());
    // Listen for slide change
    emblaApi.on("select", () => onSelect(emblaApi));
    // Optional: reset selectedIndex on re-init
    onSelect(emblaApi);
  }, [emblaApi]);

  return (
    <section className="relative w-full py-12 md:py-16 font-barlow bg-white">
      <div className="container mx-auto px-6 md:px-10">
        <div className="flex justify-center items-center text-center">
          <HeadingSection
            text="Our Premium Fleet"
            heading="Luxury Vehicles for Every Occasion"
          />
        </div>

        <div className="relative flex items-center justify-center">
          <Carousel
            opts={{ align: "center", loop: true }}
            className="w-full max-w-[1400px]"
            setApi={(api) => setEmblaApi(api)}
          >
            {/* Left Arrow - hidden on small screens */}
            <CarouselPrevious
              className="hidden md:flex absolute -left-8 sm:-left-12 lg:-left-16 z-20 w-10 h-10 rounded-full bg-primary-accent items-center justify-center shadow-custom transition"
              aria-label="Previous"
            >
              <ArrowLeft className="text-secondary-accent w-5 h-5" />
            </CarouselPrevious>

            <CarouselContent className="-ml-4">
              {busItems.map((bus) => (
                <CarouselItem
                  key={bus.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <VehicalCard bus={bus} onBookNow={handleBookNow} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Right Arrow - hidden on small screens */}
            <CarouselNext
              className="hidden md:flex absolute -right-8 sm:-right-12 lg:-right-16 z-20 w-10 h-10 rounded-full bg-primary-accent items-center justify-center shadow-custom transition"
              aria-label="Next"
            >
              <ArrowRight className="text-secondary-accent w-5 h-5" />
            </CarouselNext>
          </Carousel>
        </div>

        {/* Pagination Dots - below carousel, only on small screens */}
        {scrollSnaps.length > 0 && (
          <div className="flex justify-center mt-4 space-x-2 md:hidden">
            {scrollSnaps.map((_, idx) => (
              <button
                key={idx}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === selectedIndex ? "bg-secondary-accent" : "bg-gray-300"
                }`}
                onClick={() => emblaApi && emblaApi.scrollTo(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
