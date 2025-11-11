import Link from "next/link";

interface BannerProps {
  title: string;
  currentPage: string;
  backgroundImage?: string;
}

const Banner = ({
  title,
  currentPage,
  backgroundImage = "/assets/banner-img.jpg",
}: BannerProps) => {
  return (
    <section
      className="relative w-full h-[200px] md:h-[280px] lg:h-[320px] flex items-center justify-center text-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-heading"></div>

      {/* Content */}
      <div className="relative z-10 text-white px-4 font-barlow-condensed">
        <h1 className="text-4xl md:text-5xl font-bold font-barlow-condensed tracking-[-0.5px] mb-2">
          {title}
        </h1>
        <div className="text-sm md:text-base text-text-accent font-barlow-condensed">
          <Link
            href="/"
            className="hover:text-white transition-colors duration-300"
          >
            Home 
          </Link>
          <span className="mx-2 text-text-accent">//</span>
          <span className="text-primary-accent">{currentPage}</span>
        </div>
      </div>
    </section>
  );
};

export default Banner;
