import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Hero from "@/component/Slider";
import Specialist from "@/component/Specialist";
import Pricelist from "@/component/Pricelist";
import ServicesSection from "@/component/WeOffer";
import HomeGallery from "@/component/Gallery";
import Whychoose from "@/component/Whychoose";
import About from "@/component/About";

export default function Home() {
  return (
    <div>
     <Hero/>
     <Specialist/>
     <ServicesSection/>
     <Pricelist/>
      <About/>
     <HomeGallery/>
     {/* <Whychoose/> */}
    
    </div>
  );
}
