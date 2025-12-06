

// "use client";

// import { motion,  useAnimation } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef } from "react";
// import { useInView } from "framer-motion";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";


// export default function Hero() {
//   const ref = useRef(null);
//   const controls = useAnimation();
//   const isInView = useInView(ref, { once: false, margin: "-100px" });

//   useEffect(() => {
//     if (isInView) {
//       controls.start("visible");
//     }
//   }, [isInView, controls]);

//   const bgVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 2 } },
//   };

//   const firstImageVariants = {
//     visible: { opacity: 0, transition: { duration: 2, delay: 2 } }, // fade out after delay
//   };

//   const secondImageVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 4, delay: 4 } }, // fade in after first image
//   };

//   const threeImageVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 6, delay: 6 } }, // fade in after first image
//   };
//   return (
//     <>
//      <section className="relative w-full h-screen overflow-hidden" ref={ref}>
//        <motion.div
//         className="absolute inset-0"
//         initial="hidden"
//         animate={controls}
//         variants={firstImageVariants}
//       >
//       <Image
//         src="/assets/images/hero2.jpg" 
//         alt="gabisalon"
//         fill
//         className="object-cover"
//         priority
//       />
//       </motion.div>

      

//        <motion.div
//         className="absolute inset-0"
//         initial="hidden"
//         animate={controls}
//         variants={secondImageVariants}
//       >
// <Image
//           src="/assets/images/hero1.jpg"
//           alt="gabisalon"
//           fill
//           className="object-cover"
//           priority
//         />
     

//       </motion.div>

//        <motion.div
//         className="absolute inset-0"
//         initial="hidden"
//         animate={controls}
//         variants={threeImageVariants}
//       >
// <Image
//           src="/assets/images/hero3.jpg"
//           alt="gabisalon"
//           fill
//           className="object-cover"
//           priority
//         />
     

//       </motion.div>


//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/50" />

//       {/* Left Text Content */}
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="absolute left-16 top-1/2 -translate-y-1/2 text-white max-w-xl"
//       >
//         <p className="text-[16px] tracking-widest mb-2">BEST PARLOUR IN YOUR AREA</p>

//         <h1 className="text-5xl md:text-5xl  leading-tight">
//           OWN YOUR <span className="text-[#FBE057]">STYLE</span> <br />
//           EMBRACE YOUR <span className="text-[#FBE057]">POWER</span>
//         </h1>
// <Link href="service">
//         <button className="mt-6 px-6 py-3 border border-white  hover:bg-white hover:text-black transition">
//           More Service 
//            <FontAwesomeIcon icon={faAngleDoubleRight} />
//         </button></Link>
//       </motion.div>

      

//       <div className="absolute right-10 bottom-60 flex flex-col items-center text-white ">
//         {/* The rotate-180 and vertical-rl classes make the text display vertically */}
//         <span className="text-sm tracking-widest rotate-360 vertical-rl">SCROLL DOWN</span>
//         <motion.div
//           initial={{ height: 0 }}
//           animate={{ height: 60 }}
//           transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
//           className="w-[2px] bg-white mt-3 "
//         />
//       </div>

//       <style jsx>{`
//         .vertical-rl {
//           writing-mode: vertical-rl;
//         }
//       `}</style>
//     </section>
    
//     </>
   
  
//   );
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
  const images = [
    "/assets/images/hero2.jpg",
    "/assets/images/hero1.jpg",
    "/assets/images/hero3.jpg",
  ];

  const [current, setCurrent] = useState(0);

  // Change image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {images.map((img, index) => (
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: current === index ? 1 : 0 }}
          transition={{ duration: 1.5 }}
        >
          <Image src={img} alt="hero" fill className="object-cover" priority />
        </motion.div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Left Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute left-16 top-1/2 -translate-y-1/2 text-white max-w-xl"
      >
        <p className="text-[16px] tracking-widest mb-2">BEST PARLOUR IN DUBAI</p>

        <h1 className="text-5xl md:text-5xl leading-tight">
          OWN YOUR <span className="text-[#FBE057]">STYLE</span> <br />
          EMBRACE YOUR <span className="text-[#FBE057]">POWER</span>
        </h1>

        <Link href="service">
          <button className="mt-6 px-6 py-3 border border-white hover:bg-white hover:text-black transition">
            More Service <FontAwesomeIcon icon={faAngleDoubleRight} />
          </button>
        </Link>
      </motion.div>

      {/* Scroll Down */}
      <div className="absolute right-10 bottom-60 flex flex-col items-center text-white ">
        <span className="text-sm tracking-widest rotate-360 vertical-rl">SCROLL DOWN</span>
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 60 }}
          transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
          className="w-[2px] bg-white mt-3"
        />
      </div>

      <style jsx>{`
        .vertical-rl {
          writing-mode: vertical-rl;
        }
      `}</style>
    </section>
  );
}
