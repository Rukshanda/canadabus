"use client";
import React from "react";

const AboutUs: React.FC = () => {
  return (
    <section className="bg-[#f3f6f7] flex justify-center items-center py-15 md:py-30">
      <div className="container px-6 md:px-20">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-15 md:gap-20">
        {/* Left Side - Title & Intro */}
        <div>
          <h2 className="text-7xl md:text-[150px] text-center md:text-left font-semibold font-barlow-condensed leading-[70px] md:leading-[150px] tracking-[-2.5px] mb-6">
            <span className="text-secondary-accent">ABOUT </span>
            <span className="text-[#d6b25e]">A</span>
          
            <span className="text-[#d6b25e]"> CITY LIMOS</span>
          </h2>
          <p className="text-3xl text-secondary-accent font-semibold font-barlow-condensed leading-[32px]">
            FOUNDED IN 2004, A CITY LIMOS HAS GROWN INTO A TRUSTED NAME FOR
            PREMIUM LIMOUSINE AND PARTY-BUS SERVICES IN THE EDMONTON MARKET.
          </p>
        </div>

        {/* Right Side - Story & Mission */}
        <div className="space-y-10">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-secondary-accent font-barlow-condensed mb-2">
              OUR STORY
            </h3>
            <p className="text-sm sm:text-[18px] text-text-accent font-plus-jakarta-sans leading-[25px]">
              Our fleet includes a wide range of luxury vehicles — from classic
              Rolls Royces and sleek Teslas to spacious party buses and stretch
              limousines. We serve a diverse set of occasions: weddings, proms
              and graduations, corporate engagements, airport transfers, nights
              on the town, birthdays, concerts and more. Over the years, we’ve
              built our reputation not just on high-end vehicles, but on
              delivering tailored experiences, punctual and courteous drivers,
              and an emphasis on making our clients feel truly looked after.
            </p>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold text-secondary-accent mb-2 font-barlow-condensed">
              OUR MISSION
            </h3>
            <p className="text-sm sm:text-[18px] text-text-accent font-plus-jakarta-sans leading-[25px]">
              Our mission is simple: to provide safe, comfortable and
              exceptional transportation experiences that exceed our clients’
              expectations. We believe that every ride — whether it’s a short
              airport transfer or a full evening of celebration — should feel
              refined, reliable and worry-free.
            </p>
          </div>
        </div>
      </div>
      </div>
    
    </section>
  );
};

export default AboutUs;
