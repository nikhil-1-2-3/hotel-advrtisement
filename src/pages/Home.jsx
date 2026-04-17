import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import Hero from "../sections/Hero";
import BrandIntro from "../sections/BrandIntro";
import RoomsPreview from "../sections/RoomsPreview";
import Suites from "../sections/Suites";
import DiningPreview from "../sections/DiningPreview";
import Amenities from "../sections/Amenities";
import LocationPreview from "../sections/LocationPreview";

const Home = () => {

  useEffect(() => {
    const reveal = () => {
      const elements = document.querySelectorAll(".fade-up, .fade-left, .fade-right");
      elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", reveal);
    reveal();
    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <BrandIntro />
      <RoomsPreview />
      <Suites />
      <DiningPreview />
      <Amenities />
      <LocationPreview />
      <Footer />
    </>
  );
};

export default Home;