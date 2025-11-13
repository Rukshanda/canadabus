import { Facebook, Twitter, Instagram, Phone, MapPin } from "lucide-react";

import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-[#212223] text-white pt-16 ">
      <div className="flex justify-center items-center">
        <div className="container mx-auto px-9 md:px-20">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-20 pb-12">
            {/* Left Column: Logo & Social */}
            <div className="flex flex-col items-center lg:items-start gap-6 flex-1 w-full md:w-[30%]">
              {/* Logo (dummy white recft, replace with Image if needed) */}
              <div className="w-[120px] sm:w-[140px] md:w-[158px]">
                <Image
                  src="/assets/logo-final-2.png"
                  alt="Logo"
                  width={158}
                  height={20}
                  className="w-full h-auto"
                />
              </div>{" "}
              {/* Headline */}
              <div className="font-bold text-center lg:text-left text-4xl font-barlow-condensed leading-9 tracking-tight-small w-full">
                CARING ABOUT YOUR SAFETY WITH PROFESSIONAL DRIVERS AND LUXURY FLEETS
              </div>
              {/* Socials */}
              <div className="flex gap-5 mt-3">
                <a
                  href="#"
                  className="rounded-full border border-primary-accent p-2.5 hover:bg-secondary-accent/30 transition-colors text-lg"
                  aria-label="Facebook"
                >
                  <Facebook size={18} className="text-primary-accent" />
                </a>
                <a
                  href="#"
                  className="rounded-full border border-primary-accent p-2.5 hover:bg-secondary-accent/30 transition-colors text-lg"
                  aria-label="Twitter"
                >
                  <Twitter size={18} className="text-primary-accent" />
                </a>
                <a
                  href="#"
                  className="rounded-full border border-primary-accent p-2.5 hover:bg-secondary-accent/30 transition-colors text-lg"
                  aria-label="Instagram"
                >
                  <Instagram size={18} className="text-primary-accent" />
                </a>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-10 lg:gap-15 xl:gap-20 items-start md:w-[50%]">
              {/* Center-Left Column: Quick Links */}
              <div className="flex-1 min-w-40">
                <div className="font-medium text-primary-accent mb-2 uppercase text-2xl font-barlow-condensed pb-1">
                  Quick Links
                </div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="/fleets"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Fleets
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Center-Right Column: Services */}
              {/* <div className="flex-1 min-w-[180px]">
                <div className="font-medium text-primary-accent mb-2 uppercase text-2xl font-barlow-condensed pb-1">
                  Services
                </div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Weddings
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Corporate Events
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Airport Transfers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Proms & Graduations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Nights Out
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary-accent flex items-center gap-2 text-extra-normal font-plus-jakarta-sans font-normal"
                    >
                      <span className="text-primary-accent font-plus-jakarta-sans text-base">
                        &rarr;
                      </span>{" "}
                      Special Events
                    </a>
                  </li>
                </ul>
              </div> */}

              {/* Right Column: Contact */}
              <div className="flex-1 min-w-[220px]">
                <div className="flex flex-col gap-6">
                  {/* Phone */}
                  <div className="flex flex-row gap-2 items-start">
                    <div className="flex items-center gap-2 mb-1">
                      <Phone size={18} className="text-primary-accent" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-text-accent">Phone Number:</span>
                      <a
                        href="tel:780-462-4940"
                        className="font-semibold underline text-xl hover:text-primary-accent font-barlow-condensed md:text-2xl"
                      >
                        780-462-4940
                      </a>
                    </div>
                  </div>
                  {/* Address */}
                  <div className="flex flex-row gap-2 items-start">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={18} className="text-primary-accent" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-text-accent">Our Address:</span>

                      <div className="font-semibold text-xl font-barlow-condensed md:text-2xl">
                        SERVING EDMONTON & CLOSE AREAS
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black py-4 text-xs px-9 md:px-36 text-gray-200 text-left">
        © All Rights Reserved – 2025
      </div>
    </footer>
  );
}
