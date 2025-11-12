"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm border-b px-5 py-3 flex justify-center items-center text-secondary-accent">
        <div className="container px-6 md:px-20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="w-[20%]">
              <div className="w-[120px] sm:w-[140px] md:w-[158px]">
                <Image
                  src="/assets/logo.png"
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
                  pathname === "/" ? "text-primary-accent" : "hover:text-gray-300"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className={`transition ${
                  pathname === "/about-us" ? "text-primary-accent" : "hover:text-gray-300"
                }`}
              >
                About
              </Link>
              <Link
                href="/fleets"
                className={`transition ${
                  pathname === "/fleets" ? "text-primary-accent" : "hover:text-gray-300"
                }`}
              >
                Fleets
              </Link>
              <Link
                href="/contact-us"
                className={`transition ${
                  pathname === "/contact-us" ? "text-primary-accent" : "hover:text-gray-300"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4 w-[20%] justify-end">
              <Search
                size={18}
                className="hidden md:inline-block cursor-pointer hover:text-gray-300 transition"
              />
              <button
                onClick={() => setIsOpen(true)}
                className="md:hidden focus:outline-none"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar for Mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#1e1f20] text-white transform ${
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
        <div className="flex flex-col justify-start p-6 text-sm font-light flex-grow overflow-y-auto">
          <nav className="flex flex-col space-y-6 mb-8">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/" ? "text-primary-accent" : "hover:text-gray-300"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about-us"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/about-us"
                  ? "text-primary-accent"
                  : "hover:text-gray-300"
              }`}
            >
              About
            </Link>
            <Link
              href="/fleets"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/fleets"
                  ? "text-primary-accent"
                  : "hover:text-gray-300"
              }`}
            >
              Fleets
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setIsOpen(false)}
              className={`transition ${
                pathname === "/contact-us"
                  ? "text-primary-accent"
                  : "hover:text-gray-300"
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
