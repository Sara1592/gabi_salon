import React from 'react'

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import ServiceList from './ServiceList';




const Pricelist = () => {

  const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-100px" });
    const controls = useAnimation();
  
    useEffect(() => {
      if (isInView) {
        controls.start("visible"); // animate in
      } else {
        controls.start("hidden"); // animate out
      }
    }, [isInView, controls]);
  
    // Framer Motion variants
    const leftColumnVariants = {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0, transition: { duration: 1 } },
    };
  
    const rightColumnVariants = {
      hidden: { opacity: 0, x: 50 },
      visible: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.3 } },
    };
  
  return (
    <div>
         <section className="w-full py-20 bg-[#212121]" ref={ref}>
  <div className="container mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-40 px-6">
    
    <motion.div
      initial="hidden"
      animate={controls}
      variants={leftColumnVariants}
      className="md:w-1/2"
    >
      <p className="text-sm text-[#FBE057] uppercase tracking-widest mb-2 font-bold">
        WHAT WE OFFER
      </p>
      <h2 className="text-3xl md:text-5xl text-white">Our Prices</h2>
    </motion.div>

   
    <motion.div
      initial="hidden"
      animate={controls}
      variants={leftColumnVariants}
      className="md:w-1/4 text-white text-lg"
    >
      <p>
        Experience luxury grooming with our diverse services designed just for you. Discover clear pricing aligned with the value you get.
      </p>
    </motion.div>
  </div>
</section>

    <ServiceList/>
    </div>

   
  )
}

export default Pricelist