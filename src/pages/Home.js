import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/HomeSections/Hero";
import Partners from "../components/HomeSections/Partners";
import Mission from "../components/HomeSections/Mission";
import Divisions from "../components/HomeSections/Divisions";

const Home = () => {
  const [showScrollUp, setShowScrollUp] = useState(false);

  // Show or hide the scroll up button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScrollUp(true);
      } else {
        setShowScrollUp(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll to the top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Sections */}
      <Hero />
      <Mission />
      <Partners />
      <Divisions />

      {/* Footer */}
      <Footer />

      {/* Scroll Up Button */}
      {showScrollUp && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition duration-300 z-50"
          style={{
            zIndex: 9999, // Ensures the button is above all other elements
          }}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default Home;
