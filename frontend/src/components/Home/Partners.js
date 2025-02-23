import React, { useEffect, useState } from "react";
import uoftLogo from "../../assets/uoft.png"; // Import the uoft.png logo
import config from "../../config";

// Partner Section Component
const Partners = () => {
  // State to store partner data
  const [partners, setPartners] = useState([
    { name: "University of Toronto", logo_url: uoftLogo }, // Preload U of T logo
  ]);

  // Fetch partner data from the API
  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await fetch(config.API_URL + "/sponsors");
        const data = await response.json();

        // Adding uoft.png to the list manually
        const updatedPartners = [
          ...data,
          { name: "University of Toronto", logo_url: uoftLogo },
        ];

        // Duplicating each partner to appear twice
        const partnersWithDuplicates = [...updatedPartners, ...updatedPartners];

        setPartners(partnersWithDuplicates); // Update with fetched data
      } catch (error) {
        console.error("Error fetching partner data:", error);
      }
    };

    fetchPartners();
  }, []);

  const sectionStyle = {
    position: "relative",
    padding: "40px 0",
    overflow: "hidden",
    whiteSpace: "nowrap",
    backgroundColor: "#111827", // Matches the bg-gray-900 from Tailwind CSS
    height: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "16px",
    color: "white",
    fontSize: "32px",
    fontWeight: "bold",
  };

  const logoContainerStyle = {
    display: "flex",
    justifyContent: "space-between", // Spreads logos evenly
    alignItems: "center",
    animation: "scroll 20s linear infinite",
    width: "200%", // Ensures continuous scroll
    marginBottom: "50",
  };

  const logoWrapperStyle = {
    flex: "1", // Evenly distribute logos
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const logoStyle = {
    maxWidth: "110px",
    objectFit: "contain",
    filter: "invert(1) brightness(1000%) grayscale(1)",
    margin: "0px 100px",
  };

  return (
    <section style={sectionStyle}>
      {/* Background Layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "#111827", // Matches Mission's dark blue background
          zIndex: 0,
        }}
      ></div>

      {/* Partner Section Content */}
      <div className="relative z-10 mb-20">
        <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-20">Our Partners</h2>
      </div>

      {/* Partner Logos */}
      <div style={{ ...logoContainerStyle, position: "relative", zIndex: 10 }}>
      {partners.map((partner, index) => (
        <div key={index} style={logoWrapperStyle}>
          <img
            src={partner.logo_url}
            alt={partner.name}
            style={{
              ...logoStyle,
              filter: partner.logo_url === uoftLogo ? "none" : "invert(1) brightness(1000%) grayscale(1)",
            }}
          />
        </div>
      ))}
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* Pause the scrolling animation on hover */
        section:hover div {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Partners;
