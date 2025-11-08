"use client";
import React from "react";

interface Stat {
  value: number;
  label: string;
}

const stats: Stat[] = [
  { value: 95, label: "COMFORTABLE FLEETS" },
  { value: 32, label: "CANADIAN CITIES" },
  { value: 120, label: "INTERCITY ROUTES" },
  { value: 67, label: "ROUTES PER DAY" },
];

const StatsSection: React.FC = () => {
  return (
    <section className="w-full py-20 bg-white font-barlow">
      <div className="container mx-auto flex flex-col sm:flex-row flex-wrap justify-center sm:justify-between items-center gap-44 sm:gap-8 px-6 sm:px-10 md:px-20">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="relative flex items-center justify-center text-center w-full sm:w-auto"
          >
            {/* Background Number */}
            <span className="absolute text-[180px] font-semibold text-[#EDF0F4] leading-[200px] uppercase font-barlow-condensed tracking-[-15px] ">
              {stat.value}
            </span>

            {/* Foreground Label */}
            <span className="relative text-sm sm:text-base md:text-lg font-semibold font-barlow-condensed text-secondary-accent leading-[28px] tracking-[-0.9px]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
