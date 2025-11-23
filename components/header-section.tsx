"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Pages with white backgrounds
  const whiteBackgroundPages = ["/fleets", "/about-us", "/contact-us", "/select-bus", "/passenger-details", "/order-placed"];
  const isWhiteBackgroundPage = whiteBackgroundPages.some(page => pathname.startsWith(page));

  // Dynamic header background logic
  const headerClass = () => {
    // Always black for booking pages
    if (pathname.startsWith("/booking")) return "bg-black text-white";

    // Homepage (transparent → white when scrolled)
    if (pathname === "/") {
      if (isScrolled) {
        return "bg-white text-gray-900 shadow-md";
      } else {
        return "bg-transparent text-white";
      }
    }

    // White background pages (white/light background with dark text)
    if (isWhiteBackgroundPage) {
      if (isScrolled) {
        return "bg-white text-gray-900 shadow-md";
      } else {
        return "bg-white text-gray-900";
      }
    }

    // Other pages (transparent → black when scrolled)
    return isScrolled
      ? "bg-black text-white shadow-custom"
      : "bg-transparent text-white";
  };

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 px-5 py-3 flex justify-center items-center transition-colors duration-300 ${headerClass()}`}
      >
        <div className="container px-6 md:px-20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="w-[20%]">
              <div className="w-[120px] sm:w-[140px] md:w-[158px]">
                <Image
                  src="/assets/logo-final-2.png"
                  alt="Logo"
                  width={158}
                  height={20}
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8 text-base font-light font-plus-jakarta-sans w-[60%] justify-center">
              <Link
                href="/"
                className={`transition ${
                  pathname === "/" 
                    ? "text-primary-accent" 
                    : (isWhiteBackgroundPage || (pathname === "/" && isScrolled))
                    ? "text-gray-700 hover:text-primary-accent" 
                    : "text-white hover:text-primary-accent"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className={`transition ${
                  pathname === "/about-us" 
                    ? "text-primary-accent" 
                    : (isWhiteBackgroundPage || (pathname === "/" && isScrolled))
                    ? "text-gray-700 hover:text-primary-accent" 
                    : "text-white hover:text-primary-accent"
                }`}
              >
                About
              </Link>
              <Link
                href="/fleets"
                className={`transition ${
                  pathname === "/fleets" 
                    ? "text-primary-accent" 
                    : (isWhiteBackgroundPage || (pathname === "/" && isScrolled))
                    ? "text-gray-700 hover:text-primary-accent" 
                    : "text-white hover:text-primary-accent"
                }`}
              >
                Fleets
              </Link>
              <Link
                href="/contact-us"
                className={`transition ${
                  pathname === "/contact-us" 
                    ? "text-primary-accent" 
                    : (isWhiteBackgroundPage || (pathname === "/" && isScrolled))
                    ? "text-gray-700 hover:text-primary-accent" 
                    : "text-white hover:text-primary-accent"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4 w-[20%] justify-end">
              <button 
                onClick={() => setIsOpen(true)} 
                className={`md:hidden focus:outline-none ${
                  (isWhiteBackgroundPage || (pathname === "/" && isScrolled)) ? "text-gray-900" : "text-white"
                }`}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar for Mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-secondary-accent text-white transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <div className="w-[120px] sm:w-[140px] md:w-[158px]">
            <Image
              src="/assets/logo-final-2.png"
              alt="Logo"
              width={158}
              height={20}
              className="w-full h-auto"
            />
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white">
            <X size={22} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col justify-start p-6 text-base font-light grow overflow-y-auto">
          <nav className="flex flex-col space-y-6">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/" ? "text-primary-accent" : "hover:text-primary-accent"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about-us"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/about-us" ? "text-primary-accent" : "hover:text-primary-accent"
              }`}
            >
              About
            </Link>
            <Link
              href="/fleets"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/fleets" ? "text-primary-accent" : "hover:text-primary-accent"
              }`}
            >
              Fleets
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/contact-us" ? "text-primary-accent" : "hover:text-primary-accent"
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;
