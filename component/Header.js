

"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiMenu, HiX } from "react-icons/hi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Service", href: "/service" },
    { name: "Team", href: "/team" },
    { name: "Price", href: "/price" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-black py-4 shadow-sm font-staatliches">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex-shrink-0 py-4">
            <Link href="/" className="flex items-center space-x-2">
               <Image
                src="/assets/images/logo1.png"
                alt="logo"
                width={150}
                height={90}
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-grow justify-center space-x-8 py-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-white hover:text-[#FBE057] transition-colors relative group pb-1 ${
                  item.name === "Home" ? "text-[#FBE057]" : ""
                }`}
              >
                {item.name}
                {item.name === "Home" && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FBE057]"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Book Now (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/booknow"
              className="px-6 py-2 bg-[#FBE057] text-black rounded-lg shadow-md hover:bg-white transition-colors hover:text-black"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-3xl text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden bg-white py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-gray-900 px-4 py-2 hover:bg-yellow-50 hover:text-[#FBE057] rounded"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block mx-4 px-6 py-3 bg-[#FBE057] text-white rounded-lg shadow-md hover:bg-black transition"
            >
              Book Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
