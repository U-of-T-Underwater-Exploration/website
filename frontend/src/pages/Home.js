import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/HomeSections/Hero";
import Partners from "../components/HomeSections/Partners";
import Mission from "../components/HomeSections/Mission";
import Divisions from "../components/HomeSections/Divisions";
import LinkedInPosts from "../components/HomeSections/LinkedInPosts";
import DepthGauge from "../components/HomeSections/DepthGauge";
import Timeline from "../components/HomeSections/Timeline";

const Home = () => {
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [depth, setDepth] = useState(0); // Represents the submarine's depth
  const [gaugeSize, setGaugeSize] = useState(120); // Default gauge size

  // Show or hide the scroll-up button and calculate depth
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const depthPercentage = scrollPosition / maxScroll; // Depth as a fraction
      setDepth(Math.round(depthPercentage * 1000)); // Scale depth to 0-1000 meters
      setShowScrollUp(scrollPosition > 200);
    };

    const handleResize = () => {
      // Dynamically adjust the gauge size based on screen width
      setGaugeSize(window.innerWidth < 768 ? 80 : 120);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    // Set initial gauge size
    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Scroll to the top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle key press for accessibility (Enter or Space to activate)
  const handleKeyPress = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      scrollToTop();
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Header */}
      <Header color="white" />

      {/* Sections */}
      <Hero />
      <Mission />
      <Partners />
      <Timeline />
      <Divisions />
      <LinkedInPosts />

      {/* Footer */}
      <Footer />

      {/* Submarine Depth Gauge Scroll Button */}
      {showScrollUp && (
        <div
          onClick={scrollToTop}
          onKeyPress={handleKeyPress}
          role="button"
          tabIndex="0"
          className="scroll-up-button fixed bottom-8 right-8 flex items-center justify-center rounded-full shadow-lg z-50 cursor-pointer"
          aria-label="Scroll to top"
        >
          {/* Depth Gauge */}
          <DepthGauge depth={depth} size={gaugeSize} />
        </div>
      )}
    </div>
  );
};

export default Home;
