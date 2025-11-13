import React from "react";
import Image from "next/image";
import HeadingSection from "./heading-section";

const Service: React.FC = () => {
  return (
    <section className="w-full py-10 md:py-16 font-barlow-condensed">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-25 px-6 md:px-20">
        {/* === Left Image === */}
        <div className="w-full md:w-1/2">
          <Image
            src="/assets/home/info-img.png" // 🔹 Replace with your image path
            alt="Luxury Party Bus"
            width={600}
            height={400}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* === Right Content === */}
        <div className="w-full md:w-[43%] flex flex-col gap-5">
          <div className="px-5 md:px-0">
          <HeadingSection
            text="What Will You Get"
            heading="    DAY AND NIGHT ROUTES IS AVAILABLE 
            FOR THE BEST TIME FOR YOU"
          />

          </div>

          {/* Item 1 */}
          <div className="mb-6">
            <div className="flex flex-row gap-2 items-start">
              <span className="text-primary-accent mr-2 text-xl md:text-2xl font-semibold leading-[25.6px] tracking-tight-small">
                01.
              </span>
              <div>
                <h3 className="text-secondary-accent text-xl md:text-2xl font-semibold mb-1 leading-[25.6px] tracking-tight-small">
                  Travel Between Cities Easily and Comfortably
                  <p className="text-text-accent text-base mt-3 font-medium leading-relaxed font-plus-jakarta-sans">
                    We maintain rigorous standards for vehicle maintenance, driver training and
                    route planning so that you can relax.
                  </p>
                </h3>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-b border-gray-200 w-full mb-6"></div>

          {/* Item 2 */}
          <div className="mb-6">
            <div className="flex flex-row gap-2 items-start">
              <span className="text-primary-accent mr-2 text-xl md:text-2xl font-semibold leading-[25.6px] tracking-tight-small">
                02.
              </span>
              <div>
                <h3 className="text-secondary-accent text-xl md:text-2xl font-semibold mb-1 leading-[25.6px] tracking-tight-small">
                  Save time and money – choose the bus
                  <p className="text-text-accent text-base mt-3 font-medium leading-relaxed font-plus-jakarta-sans">
                    Comfort, safety, and speed – everything for your journey. With us, always on
                    time and hassle-free.
                  </p>
                </h3>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="bg-primary-accent transition-colors text-secondary-accent font-semibold text-base font-barlow-condensed py-6 px-8 rounded-light w-1/2 md:w-1/3">
            READ MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default Service;
