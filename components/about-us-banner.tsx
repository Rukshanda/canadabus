"use client";
import Image from "next/image";

const AboutUsBanner = () => {
  return (
    <section className="relative w-full md:h-[90vh] font-barlow-condensed">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/about/about-img.jpg"
          alt="Luxury Transportation Banner"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-4 md:px-6">
        {/* This is the main content */}
        <div className="w-[50%] text-center flex flex-col items-center justify-center py-20">
          <h2 className="text-white text-2xl sm:text-3xl md:text-7xl font-bold leading-tight uppercase mb-4 font-barlow-condensed">
            Ready to Experience <br className="hidden sm:block" />
            Luxury Transportation?
          </h2>

          <p className="text-gray-200 max-w-2xl text-sm sm:text-base md:text-lg mb-6 font-plus-jakarta-sans">
            Book your premium limousine or party bus today. Our professional team
            is standing by to make your journey unforgettable.
          </p>

          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold text-sm md:text-base px-6 py-3 rounded-sm transition-colors">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutUsBanner;
