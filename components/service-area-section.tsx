import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import React from "react";
import HeadingSection from "./heading-section";

const services = [
  {
    title: "PROMS & GRADUATIONS",
    img: "/assets/home/service-1.png",
  },
  {
    title: "CORPORATE EVENTS",
    img: "/assets/home/service-2.png",
  },
  {
    title: "AIRPORT TRANSFERS",
    img: "/assets/home/service-3.png",
  },
  {
    title: "CONCERTS & EVENTS",
    img: "/assets/home/service-4.png",
  },
];

const locations = [
  "Edmonton",
  "Sherwood Park",
  "Beaumont",
  "Leduc",
  "Spruce Grove",
  "Stony Plain",
  "St. Albert",
  "Gibbons",
  "Fort McMurray",
  "Ardrossan",
  "Edson",
  "Red Deer",
  "Hinton",
  "Jasper",
];

export default function ServiceAreaSection() {
  return (
    <section className="bg-[#EFF3F4] py-12 md:py-20 mt-5 font-barlow">
      <div className="container mx-auto px-4 md:px-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6 mb-8 md:mb-10">
          <div className="md:text-left text-center">
           <HeadingSection text="Service Coverage" heading="Our comprehensive services and areas we covers" mobileHeading="Popular destinations"/>
          </div>

          {/* Arrow Buttons */}
          <div className="hidden md:flex items-center gap-4 ml-auto sm:mt-5">
            <button
              type="button"
              aria-label="previous"
              className="w-18 h-18 rounded-full bg-primary-accent flex items-center justify-center shadow-sm"
            >
              <ArrowLeft className="text-secondary-accent" size={18} strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="next"
              className="w-18 h-18 rounded-full bg-primary-accent flex items-center justify-center shadow-sm"
            >
              <ArrowRight className="text-secondary-accent" size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8">
          {services.map((s, i) => (
            <article
              key={i}
              className="relative h-[320px] sm:h-[360px] md:h-[380px] lg:h-[420px] overflow-hidden  shadow-md"
              aria-label={s.title}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  style={{ objectFit: "cover" }}
                  priority={i < 2}
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/35 to-transparent" />

              {/* Title + Arrow */}
              <div className="absolute left-4 bottom-4 right-4 pb-4 flex items-center justify-between">
                <h3 className="text-white text-sm md:text-base font-semibold tracking-wider uppercase font-barlow-condensed leading-[31.2px] tracking-[-0.5px]">
                  {s.title}
                </h3>
                <ArrowRight
                  className="text-white/90"
                  size={20}
                  strokeWidth={2}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Location Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
          {locations.map((loc, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[4px] py-4 px-4 text-center text-sm md:text-base font-bold font-plus-jakarta-sans text-secondary-accent"
            >
              {loc}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
