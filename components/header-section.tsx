"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Menu, X, Search } from "lucide-react";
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

  // Dynamic header background logic
  const headerClass = () => {
    // Always black for booking pages
    if (pathname.startsWith("/booking")) return "bg-black text-white";

    // Homepage (mobile transparent → black when scrolled)
    if (pathname === "/") {
      if (isScrolled) {
        return "bg-black text-white shadow-custom";
      } else {
        return "md:bg-white md:text-secondary-accent bg-transparent text-white";
      }
    }

    // Other pages
    return isScrolled
      ? "bg-black text-white shadow-custom"
      : "bg-white text-secondary-accent";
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
            <nav className="hidden md:flex items-center space-x-8 text-sm font-light font-plus-jakarta-sans w-[60%] justify-center">
              <Link
                href="/"
                className={`transition ${
                  pathname === "/" ? "text-primary-accent" : "hover:text-primary-accent"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className={`transition ${
                  pathname === "/about-us" ? "text-primary-accent" : "hover:text-primary-accent"
                }`}
              >
                About
              </Link>
              <Link
                href="/fleets"
                className={`transition ${
                  pathname === "/fleets" ? "text-primary-accent" : "hover:text-primary-accent"
                }`}
              >
                Fleets
              </Link>
              <Link
                href="/contact-us"
                className={`transition ${
                  pathname === "/contact-us" ? "text-primary-accent" : "hover:text-primary-accent"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4 w-[20%] justify-end">
              <Search
                size={18}
                className="hidden md:inline-block cursor-pointer hover:text-primary-accent transition"
              />
              <button onClick={() => setIsOpen(true)} className="md:hidden focus:outline-none">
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
              src="/assets/logo.png"
              alt="Logo"
              width={158}
              height={20}
              className="w-full h-auto"
            />
          </div>
          <button onClick={() => setIsOpen(false)}>
            <X size={22} />
          </button>
        </div>

        {/* Navigation Links + Search */}
        <div className="flex flex-col justify-start p-6 text-sm font-light grow overflow-y-auto">
          <nav className="flex flex-col space-y-6 mb-8">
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

          {/* Search Bar Below Nav Items */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-white text-black py-2 pl-3 pr-10 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary-accent"
            />
            <Search
              size={18}
              className="absolute right-3 top-2.5 text-gray-500 cursor-pointer"
            />
          </div>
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
