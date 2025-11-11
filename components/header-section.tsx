"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import Link from "next/link";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm px-5  py-3 flex justify-center items-center text-secondary-accent">
        <div className="container px-6 md:px-20">
          <div className=" flex items-center justify-between ">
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

            {/* Nav Links (desktop) */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-light font-plus-jakarta-sans w-[60%] justify-center">
              <Link href="/" className="hover:text-gray-300 transition">
                Home
              </Link>
              <Link href="/about-us" className="hover:text-gray-300 transition">
                About
              </Link>
              <Link href="/fleets" className="hover:text-gray-300 transition">
                Fleets
              </Link>
              <Link href="/contact-us" className="hover:text-gray-300 transition">
                Contact
              </Link>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4 w-[20%] justify-end">
              <Search size={18} className="cursor-pointer hover:text-gray-300 transition" />
              {/* Hamburger (mobile) */}
              <button onClick={() => setIsOpen(true)} className="md:hidden focus:outline-none">
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar for mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#1e1f20] text-white transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <div className="w-16 h-6 bg-white"></div>
          <button onClick={() => setIsOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col space-y-6 p-6 text-sm font-light">
          <Link
            href="/"
            className="hover:text-gray-300 transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about-us"
            className="hover:text-gray-300 transition"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            href="/fleets"
            className="hover:text-gray-300 transition"
            onClick={() => setIsOpen(false)}
          >
            Fleets
          </Link>
          <Link
            href="/contact-us"
            className="hover:text-gray-300 transition"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>

      {/* Overlay when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#ffff]/30 bg-opacity-40 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;
