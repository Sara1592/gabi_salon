"use client";

import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const galleryImages = [
  "/assets/images/background/service1.webp",
  "/assets/images/background/service2.webp",
  "/assets/images/background/service3.webp",
  "/assets/images/background/service4.webp",
  "/assets/images/background/slider1.jpg",
  "/assets/images/background/slide2.jpg",
];

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white px-6 sm:px-10 lg:px-16 py-16">
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-2 xl:grid-cols-4">
        {/* Column 1: Logo + About */}
        <div className="space-y-4">
          <h4 className="text-lg  uppercase tracking-[0.3em] text-[#b48c56] mb-6">
       About
          </h4>
          {/* <Link href="/" className="inline-flex items-center">
            <Image src="/assets/images/logo.png" alt="Logo" width={160} height={80} />
          </Link> */}
          <p className="text-[16px] text-gray-300 leading-relaxed">
            Elevating grooming, inspiring style. Barber Trim Your Beard crafts exceptional looks
            that reflect your individuality with a passion for detail and comfort.
          </p>
          <p className="text-xs uppercase tracking-[0.1em] text-[#b48c56]">
            Grooming Style Confidence
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-lg  uppercase tracking-[0.3em] text-[#b48c56] mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3 text-[16px]">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                >
                  {/* <span className="h-[2px] w-6 bg-white" /> */}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Location */}
        <div>
          <h4 className="text-lg  uppercase tracking-[0.3em] text-[#b48c56] mb-6">
            Location
          </h4>
          <p className="text-[16px] text-gray-300 leading-relaxed">
            123 Main Street, Cityville, Stateburg, 98765
          </p>
          <p className="mt-4 text-[16px] text-gray-300">Phone: (555) 123-4567</p>
          <p className="text-[16px] text-gray-300">Email: info@barbershop.com</p>
          <p className="mt-4 text-[15px] uppercase tracking-[0.2em] text-[#b48c56]">
            Mon-Fri: 9:00 - 20:30 
            <br/>Sat: 10:00 - 18:30
          </p>
        </div>

        {/* Column 4: Gallery */}
        <div>
          <h4 className="text-lg uppercase tracking-[0.3em] text-[#b48c56] mb-6">
            Gallery
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {galleryImages.map((src, index) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                  sizes="(max-width: 768px) 33vw, 120px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-white/10 pt-6 text-xm text-gray-400 flex flex-col sm:flex-row justify-between gap-4">
        <p>© {new Date().getFullYear()} . All rights reserved.</p>
        <p>Privacy · Terms · Cookies</p>
      </div>
    </footer>
  );
};

export default Footer;