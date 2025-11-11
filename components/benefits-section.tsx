import Image from "next/image";

const benefits = [
  { img: "/assets/home/waiting-room-icon.png", title: "Free Waiting Time" },
  { img: "/assets/home/waiting-room-icon.png", title: "Door-to-Door Service" },
  { img: "/assets/home/waiting-room-icon.png", title: "Meet & Greet" },
  { img: "/assets/home/waiting-room-icon.png", title: "Private Transfer" },
  { img: "/assets/home/waiting-room-icon.png", title: "Flight Tracking" },
  { img: "/assets/home/waiting-room-icon.png", title: "Licensed Chauffeurs" },
  { img: "/assets/home/waiting-room-icon.png", title: "Instant Confirmation" },
];

export default function BenefitsSection() {
  return (
    <section className="bg-secondary-accent text-white py-16 px-4 md:px-10 lg:px-20 lg:min-h-[130vh] flex justify-center mb-50 sm:mb-80 md:mb-60">
      <div className="container px-4 md:px-20">


      <div className="" >
        {/* === Header === */}
        <div className="text-center max-w-5xl mx-auto mb-12">
          <p className="text-base tracking-[3px] text-primary-accent mb-3 font-plus-jakarta-sans uppercase">
            Our Benefits
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug font-barlow-condensed uppercase">
            Our luxury cars are equipped with{" "}
            <span className="text-primary-accent">comfortable</span>
          </h2>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug font-barlow-condensed uppercase">
            <span className="text-primary-accent">seats and facilities</span>{" "}
            for your pleasant and convenient journey
          </h2>
        </div>

        {/* === Benefits Icons (now images) Section === */}
        <div className="flex w-full flex-wrap gap-5 items-center md:gap-0 justify-center md:justify-between mb-12">
          {benefits.map(({ img, title }, index) => (
            <div
              key={index}
              
            >
                <div className="flex flex-col items-center text-center">
                         <div className="mb-3 flex items-center justify-center w-12 h-12 rounded-full bg-[#222222] border border-secondary-accent/30 overflow-hidden">
                <Image
                  src={img}
                  alt={title}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <p className="text-sm font-medium uppercase tracking-tight text-gray-300">
                {title}
              </p>
                </div>
          
            </div>
          ))}
        </div>
      </div>

      {/* === Image Section === */}
      <div className=" mt-10">
        <div className="relative">
                <div className="absolute inset-0">
          <Image
            src="/assets/home/benefit-img.png"
            alt="Luxury Car Interior"
            width={1000}
            height={500}
            className="w-full"
            priority
          />
        </div>
        </div>
    
      </div>
            </div>
    </section>
  );
}
