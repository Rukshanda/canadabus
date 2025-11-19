"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";
import Image from "next/image";
import HeadingSection from "./heading-section";

const testimonials = [
  {
    text: "Absolutely brilliant service! The driver was punctual, the car spotless, and the journey was smooth. Pricing was transparent and overall experience fantastic.",
    name: "Olivia",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&w=80&h=80",
  },
  {
    text: "This place consistently impresses. Fresh ingredients, beautiful presentation, and a calm, enjoyable atmosphere. A true gem that always exceeds expectations.",
    name: "Scott",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?crop=faces&fit=crop&w=80&h=80",
  },

  {
    text: "The best sushi I have ever had! Taste, service, and presentation were all top-notch. Every visit feels special, making it a must-visit for food lovers.",
    name: "Sophia Bennett",
    image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?crop=faces&fit=crop&w=80&h=80",
  },
];



export default function TestimonialCarousel() {
  return (
    <section className=" bg-white relative py-6 md:py-12">
      <div className="container mx-auto px-6 md:px-20">
        <Carousel
          opts={{
            align: "center", // Changed to center for better alignment
            loop: true,
          }}
          className="relative w-fulsl"
        >
          {/* === Header & Arrows (for desktop) === */}
          <div className="relative mb-3 md:mb-14 md:px-2">
            <div className="flex md:justify-between md:items-center">
              <div className="text-center md:text-left flex items-center md:items-start justify-center md:justify-start w-full">
              <HeadingSection text="testimonials" heading="what our clients say" />

              </div>
              <div className="hidden md:flex gap-5 absolute right-0">
                <CarouselPrevious className="static bg-primary-accent hover:bg-primary-accent/90 text-secondary-accent rounded-full w-15 h-15 flex items-center justify-center shadow-custom" />
                <CarouselNext className="static bg-primary-accent hover:bg-primary-accent/90 text-secondary-accent rounded-full w-15 h-15 flex items-center justify-center shadow-custom" />
              </div>
            </div>
          </div>

          {/* === Carousel Slides === */}
          <CarouselContent className="ml-0 md:ml-4">
            {testimonials.map((item, i) => (
              <CarouselItem
                key={i}
                className="basis-full flex justify-center sm:basis-1/2 sm:justify-start lg:basis-[34.3333%] px-6"
              >
                <Card className="px-8 py-10 w-full max-w-[430px] h-[500px] text-center flex justify-center items-center shadow-[3px_3px_9px_0px_#A4A4BA33] rounded-none border border-input-background hover:shadow-lg transition-shadow duration-300">
                  <Quote className="text-primary-accbg-prismary-accent mx-auto mb-4" size={26} />
                  <CardContent className="text-muted-foreground text-sm italic leading-relaxed">
                    {item.text}
                  </CardContent>
                  <div className="mt-6 flex flex-col items-center">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="rounded-full mb-2 object-cover"
                    />
                    <p className="text-xs font-semibold tracking-wide">
                      {item.name}
                    </p>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* === Arrows below for mobile === */}
          <div className="flex md:hidden gap-2 justify-center mt-10">
            <CarouselPrevious className="static bg-white hover:bg-white text-secondary-accent rounded-full w-12 h-12 flex items-center justify-center shadow-custom" />
            <CarouselNext className="static bg-white hover:bg-white text-secondary-accent rounded-full w-12 h-12 flex items-center justify-center shadow-custom" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
