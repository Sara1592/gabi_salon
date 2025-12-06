"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScissors,
  faCouch,
  faFlask,
  faMagnifyingGlass,
  faAnglesUp,
} from "@fortawesome/free-solid-svg-icons";

const accordionItems = [
  {
    id: "experts",
    title: "Experienced Barbers",
    description:
      "Our team comprises seasoned barbers who bring a rich tapestry of expertise, honed over years of dedicated practice...",
    icon: faScissors,
    image: "/assets/images/background/service1.webp",
  },
  {
    id: "environment",
    title: "Relaxing Environment",
    description:
      "Step into a refined space curated for comfort. From plush seating to calming aromas...",
    icon: faCouch,
    image: "/assets/images/background/service2.webp",
  },
  {
    id: "products",
    title: "Premium Grooming Products",
    description:
      "We exclusively use top-tier products to ensure your hair and skin receive the care they deserve...",
    icon: faFlask,
    image: "/assets/images/background/service3.webp",
  },
  {
    id: "detail",
    title: "Attention to Detail",
    description:
      "Every visit is approached with meticulous care. From consultations to final styling touches...",
    icon: faMagnifyingGlass,
    image: "/assets/images/background/service4.webp",
  },
];

const Whychoose = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-[#1f1f1f] text-white py-16 px-4 sm:px-6 lg:px-12">
      <motion.div
        className="max-w-5xl mx-auto space-y-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* Title Section */}
        <div className="text-center space-y-4">
          <motion.p
            className="text-xs tracking-[0.2em] text-[#b48c56] uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Why Choose Our Shop?
          </motion.p>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Our Differences
          </motion.h2>

          <motion.p
            className="text-sm sm:text-base text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Experience our unique approach to grooming – where personalized
            service meets skilled artistry.
          </motion.p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {accordionItems.map((item) => {
            const isOpen = openItem === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="rounded-xl border border-white/5 bg-black/40 overflow-hidden"
              >
                {/* Header Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex flex-col items-center gap-4 px-5 py-4 text-center sm:flex-row sm:justify-between sm:text-left"
                  onClick={() => toggleItem(item.id)}
                >
                  <div className="flex items-center gap-4 w-full">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="text-2xl text-white"
                    />
                    <span className="text-lg sm:text-xl uppercase tracking-wide">
                      {item.title}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 0 : 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FontAwesomeIcon
                      icon={faAnglesUp}
                      className="text-xl text-[#b48c56]"
                    />
                  </motion.div>
                </motion.button>

                {/* Accordion Content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`${item.id}-content`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                      className="grid gap-6 px-5 pb-6 md:grid-cols-[1.2fr_0.8fr] items-center"
                    >
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="text-sm sm:text-base text-gray-300 leading-relaxed"
                      >
                        {item.description}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="w-full aspect-4/3 rounded-lg overflow-hidden"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Whychoose;
