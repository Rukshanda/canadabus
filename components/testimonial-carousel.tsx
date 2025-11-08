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
    text: "Absolutely delightful! The sushi here is always fresh and beautifully presented, with a fantastic variety of rolls and sashimi to choose from. The atmosphere is warm and inviting.",
    name: "STEFANIE RASHFORD",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    text: "An amazing experience every time. The staff is so attentive, and the dishes are prepared to perfection. Highly recommended for sushi lovers!",
    name: "MICHELLE KELLER",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    text: "This place never disappoints. Fresh ingredients, beautiful presentation, and such a relaxing vibe. A true gem!",
    name: "OLIVIA SCOTT",
    image: "https://randomuser.me/api/portraits/women/52.jpg",
  },
  {
    text: "The best sushi I've ever had! Everything from taste to service was top-notch.",
    name: "SOPHIA BENNETT",
    image: "https://randomuser.me/api/portraits/women/40.jpg",
  },
];

export default function TestimonialCarousel() {
  return (
    <section className="mt-60 bg-white relative">
      <div className="container mx-auto px-4 md:px-20">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="relative w-full"
        >
          {/* === Header & Arrows === */}
          <div className="relative mb-14">
            <div>
              <HeadingSection text="testimonials" heading=" what our clients say" />
            </div>

            {/* Absolute arrows on top-right */}
            <div className="absolute top-12 right-0 flex gap-4">
              <CarouselPrevious className="bg-[#d4b66c] hover:bg-[#c3a75d] text-white rounded-full w-12 h-12 flex items-center justify-center shadow-md" />
              <CarouselNext className="bg-[#d4b66c] hover:bg-[#c3a75d] text-white rounded-full w-12 h-12 flex items-center justify-center shadow-md" />
            </div>
          </div>

          {/* === Carousel Slides === */}
          <CarouselContent>
            {testimonials.map((item, i) => (
              <CarouselItem
                key={i}
                className="basis-full sm:basis-1/2 lg:basis-1/3 px-4"
              >
                <Card className="p-8 text-center shadow-[3px_3px_9px_0px_#A4A4BA33] rounded-none border border-[#DDDDDD] hover:shadow-lg transition-shadow duration-300">
                  <Quote className="text-[#d4b66c] mx-auto mb-4" size={26} />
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
        </Carousel>
      </div>
    </section>
  );
}
