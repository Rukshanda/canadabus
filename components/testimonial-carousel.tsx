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
    image: "/assets/home/client.jpg",
  },
  {
    text: "An amazing experience every time. The staff is so attentive, and the dishes are prepared to perfection. Highly recommended for sushi lovers!",
    name: "MICHELLE KELLER",
    image: "/assets/home/client.jpg",
  },
  {
    text: "This place never disappoints. Fresh ingredients, beautiful presentation, and such a relaxing vibe. A true gem!",
    name: "OLIVIA SCOTT",
    image: "/assets/home/client.jpg",
  },
  {
    text: "The best sushi I've ever had! Everything from taste to service was top-notch.",
    name: "SOPHIA BENNETT",
    image: "/assets/home/client.jpg",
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
