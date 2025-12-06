
"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const services = [
  {
    title: "HAIR CONTOURING", 

    img: "/assets/images/serv.jpg",
  },
  {
    title: "HAIR TREATMENT", 
    img: "/assets/images/about-image.jpg",
  },
  {
    title: "BALAYAGE", 
    img: "/assets/images/port7.jpg",
  },
  {
    title: "NAILS",
    img: "/assets/images/nail.jpg",
  },
];

const Specialist = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  const leftColumnVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  const rightColumnVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.3 } },
  };

  return (
    <>
     
      <section className="w-full py-10 md:py-20 bg-[#212121]" ref={ref}>
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-40 px-4 md:px-6">

         
          <motion.div
            initial="hidden"
            animate={controls}
            variants={leftColumnVariants}
            className="md:w-1/2 text-center md:text-left"
          >
            <p className="text-sm text-[#FBE057] uppercase tracking-widest mb-2 font-bold">
              OUR MAIN SERVICES
            </p>
            <h2 className="text-3xl md:text-5xl text-white">
              Our Specialities
            </h2>
          </motion.div>

          
          <motion.div
            initial="hidden"
            animate={controls}
            variants={leftColumnVariants}
            className="md:w-1/4 text-white text-lg text-center md:text-left"
          >
            <p>
              Ultimate grooming for the modern man. Look and feel your best
              with our skilled stylists and premium products.
            </p>
          </motion.div>

        </div>
      </section>

     
      <section className="w-full h-auto bg-[#212121]">

        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-4 md:px-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group overflow-hidden cursor-pointer h-64 md:h-[550px]"
            >
             
              <Image
                src={service.img}
                alt={service.title}
                width={1200}
                height={1200}
                className="object-cover transition-all duration-500 grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105"  />

              
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-black/30 backdrop-blur-md text-white p-4 flex items-center justify-between"
                initial={{ height: 60 }}
                whileHover={{ height: 80 }}
                transition={{ duration: 0.5 }}
              >
                <span className="font-semibold">{service.title}</span>
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FontAwesomeIcon icon={faArrowRight} className="text-white" />
                </motion.span>
              </motion.div>

            </motion.div>
          ))}
        </div>

        
        <div className="pt-6 pb-6 md:pt-9 md:pb-9">
          <Link href="/service">
          <button className="mt-6 px-6 py-3 border border-white text-white hover:text-[#FBE057] transition block mx-auto">
            More Service
            <FontAwesomeIcon icon={faAngleDoubleRight} className="ml-2" />
          </button>
          </Link>
        </div>

      </section> 
    </>
  );
};

export default Specialist;
