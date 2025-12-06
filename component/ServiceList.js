
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";

const services = [
  { name: "Hair Contouring", price: "AED 315" },
  { name: "Eyebrow Lamination", price: "AED 200" },
  { name: "Eyebrow Lamination with Tinting", price: "AED 250" },
  { name: "Half Head Balayage Short", price: "AED 420" },
  { name: "Balayage Short - Very Long", price: "AED 840" },
  { name: "Roots Half Color 10", price: "AED 175" },
  { name: "Quarter Highlights", price: "AED 420" },
  { name: "Roots Color 10", price: "AED 315" },
  { name: "Davines Treatment", price: "AED 250" },
  { name: "Hair Extensions 60cm", price: "AED 1800" },
  { name: "Manicure With Cat Eye", price: "AED 230" },
  { name: "Gelish Overlay", price: "AED 190" },
  { name: "Nose Waxing", price: "AED 35" },
  { name: "Express Facial", price: "AED 220" },
];

export default function ServiceList() {
  const leftColumn = services.slice(0, 7);
  const rightColumn = services.slice(7);

  return (
    <section className="bg-[#212121] text-white py-10 px-4 sm:px-6">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">

        {/* LEFT COLUMN */}
        <div className="space-y-1">
          {leftColumn.map((item, i) => (
            <ServiceRow
              key={i}
              name={item.name}
              price={item.price}
              direction="left"
            />
          ))}
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-1">
          {rightColumn.map((item, i) => (
            <ServiceRow
              key={i}
              name={item.name}
              price={item.price}
              direction="right"
            />
          ))}
        </div>

      </div>

      <div className="text-center mt-10">
        <Link href="service">
        <button className="border px-8 py-3 text-sm sm:text-base tracking-wide hover:bg-white hover:text-black transition duration-300">
          VIEW DETAILED SERVICES
          <FontAwesomeIcon icon={faAngleDoubleRight} className="ml-2" />
        </button></Link>
      </div>
    </section>
  );
}

const ServiceRow = ({ name, price, direction }) => {
  const initialX = direction === "left" ? -40 : 40;

  return (
    <div
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="group flex flex-wrap items-center gap-3 cursor-pointer py-3"
    >
      {/* NAME */}
      <span className="font-semibold tracking-wide group-hover:text-[#FBE057] mr-0 sm:mr-3 uppercase text-sm sm:text-base min-w-0">
        {name}
      </span>

      {/* LINE */}
      <div className="flex-1 h-px bg-white group-hover:bg-[#FBE057] transition-all duration-300 min-w-[80px]" />

      {/* PRICE */}
      <span
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="text-[#FBE057] font-bold tracking-wide sm:ml-3 whitespace-nowrap text-sm sm:text-base"
      >
        {price}
      </span>
    </div>
  );
};
