"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  { title: "Hair Contouring", icon: "/assets/images/icon_1.png" },
  { title: "Lamination", icon: "/assets/images/icon_2.png" },
  { title: "Balayage", icon: "/assets/images/women.png" },
  { title: "Cut, Style & Color", icon: "/assets/images/cutting.png" },
  { title: "Hair Treatment", icon: "/assets/images/hair-treatment.png" },
  { title: "Hair Extension", icon: "/assets/images/hair-extension.png" },
{ title: "Nails", icon: "/assets/images/nail-polish.png" },
{ title: "Nail Extension", icon: "/assets/images/nail.png" },
{ title: "Waxing", icon: "/assets/images/waxing.png" },
{ title: "Facial", icon: "/assets/images/face.png" },
];

export default function ServicesSection() {
  return (
    <section className="relative py-20 bg-amber-50">
      
      {/* BACKGROUND BIG TEXT */}
      {/* <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                     text-[150px]  text-[#00000020] tracking-widest 
                     pointer-events-none select-none hidden md:block">
        SERVICES
      </h1> */}

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        
        {/* TITLE */}
        <h2 className="text-center text-4xl text-[#2c2c2c] mb-4">
          Our Service
        </h2>

        {/* SUBTITLE */}
        <p className="text-center text-[#2c2c2c] text-lg max-w-3xl mx-auto mb-12">
          We provide premium grooming services designed for today’s modern man. From classic haircuts to advanced skin care, our expert stylists ensure you leave looking sharp and feeling confident.
        </p>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl p-6 text-center shadow-lg cursor-pointer"
            >
              <div className="flex justify-center mb-4">
                <Image
                  src={service.icon}
                  width={55}
                  height={55}
                  alt={service.title}
                />
              </div>

              <h3 className="text-lg  text-gray-800">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
