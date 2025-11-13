import Image from "next/image";
import React from "react";

interface VehicalCardProps {
  src: string;
  title: string;
  subtitle: string;
  className?: string;
}

const VehicalCard: React.FC<VehicalCardProps> = ({ src, title, subtitle, className }) => {
  return (
    <div
      className={`border border-input-background bg-white text-center py-8 hover:shadow-custom transition flex flex-col gap-10 ${className}`}
    >
      {/* Vehicle Image */}
      <div className="relative w-full h-[180px] sm:h-[200px] lg:h-[220px] flex items-center justify-center">
        <Image src={src} alt={title} fill style={{ objectFit: "contain" }} />
      </div>

      {/* Text */}
      <div>
      <h3 className="mt-4 font-bold font-barlow-condensed text-normal md:text-2xl uppercase leading-[34px] tracking-[0]">{title}</h3>
      <p className="text-sm md:text-base text-text-accent font-barlow-condensed mt-1">{subtitle}</p>
      </div>

    </div>
  );
};

export default VehicalCard;
