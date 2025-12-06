"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  // Parallax effect for background image
  const y = useTransform(scrollYProgress, [0, 1], ["-60%", "60%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.8]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-auto overflow-hidden px-10 py-10 bg-amber-50"
    >
      <div className="relative w-full h-[800px] overflow-hidden" >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, scale, opacity }}
        className="absolute inset-0 "
      >
        <Image
          src="/assets/images/gabisamia.jpg"
          alt="Barber shop background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </motion.div>

      {/* Content Container - Positioned at Bottom */}
      <div className="relative z-10 h-full min-h-screen flex items-end">
        <div className="w-full px-6 sm:px-10 lg:px-20 pb-12 lg:pb-20">
          <div className="max-w-7xl mx-auto">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="text-5xl sm:text-6xl lg:text-7xl  text-white uppercase tracking-tight"
              >
                ABOUT US
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#b48c56]"
              >
                {/* Our Team Skill */}
              </motion.p>
            </div>

            {/* Two Column Text Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative">
              {/* Golden Divider Line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[#b48c56] transform -translate-x-1/2" />

              {/* Left Column */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white space-y-4"
              >
                <p className="text-base sm:text-lg leading-relaxed">
                  Meet Gabi Samia, the visionary hair maestro with 28 years of dedicated service in Dubai. Starting from scratch, he has become a symbol of excellence. Specializing in hair coloring, Gabi has served clients from all nationalities in UAE , showcasing a rich tapestry of experiences.
                </p>
              </motion.div>

              {/* Right Column */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-white space-y-6"
              >
                <p className="text-base sm:text-lg leading-relaxed">
                  His artistry transcends borders, making him the go-to expert for those seeking elegance, precision, and a touch of glamour. Gabi Sami's legacy is one of passion, mastery, and the relentless pursuit of beauty in every strand..
                </p>
                
                {/* Founder Signature */}
                <div className="pt-4 border-t border-white/20">
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-2xl sm:text-3xl font-semibold text-white mb-2"
                    style={{ fontFamily: "cursive" }}
                  >
                    GABI SAMIA'S 
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="text-sm uppercase tracking-wider text-gray-300"
                  >
                    CEO
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className="relative w-full h-auto">
        <h2 className="text-black uppercase tracking-[0.2em] text-center text-2xl sm:text-4xl lg:text-5xl pt-10 mx-10">
          “Radiate with confidence, like a starlit sky, your skin shines with the brilliance of self-care”
        </h2>
        <div className="mt-20 flex justify-center">
          {/* <Image
            src="/assets/images/about_logo.png"
            alt="Logo"
            width={200}
            height={200}
            className="object-contain"
          /> */}
        </div>
      </div>
    </section>
  );
};

export default About;

