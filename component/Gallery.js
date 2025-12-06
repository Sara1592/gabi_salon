import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";


const galleryImages = [
  "/assets/images/gabi1.png",
  "/assets/images/gabi2.png",
  "/assets/images/gabi3.png",
  "/assets/images/gabi4.png",
  "/assets/images/gabi5.png",
  "/assets/images/gabi6.png",
];

const HomeGallery = () => {
  return (
    <section className="bg-black text-white py-16 px-4 sm:px-6 lg:px-10">
      <div className="container mx-auto space-y-10">
        <div className="grid gap-6 md:grid-cols-[minmax(0,3fr)_auto] items-center">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#FBE057] font-semibold">
              OUR PHOTO GALLERY
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mt-3">
              Our Shop images
            </h2>
          </div>
          <div className="flex md:justify-end">
            <Link href="team">
            <button className="border border-white px-6 py-3 text-sm sm:text-base tracking-wide hover:bg-white hover:text-black transition duration-300">
              Our Team
              <FontAwesomeIcon icon={faAngleDoubleRight} className="ml-2" />
            </button></Link>
          </div>
        </div>

        <div className="overflow-hidden border border-white/10">
          <motion.div
            className="flex"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, repeatType: "loop", duration: 35, ease: "linear" }}
          >
            {[...galleryImages, ...galleryImages].map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative aspect-3/2 w-72 sm:w-80 lg:w-96 shrink-0"
              >
                <Image
                  src={src}
                  alt="Salon gallery image"
                  fill
                  sizes="(max-width: 768px) 320px, (max-width: 1024px) 420px, 480px"
                  className="object-cover"
                  priority={index < 2}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeGallery;
