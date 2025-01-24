import React, { useEffect, useState } from "react";
import uoftLogo from "../../assets/uoft.png"; // Import the uoft.png logo
import config from '../../config';

// Partner Section Component
const Partners = () => {
  // State to store partner data
  const [partners, setPartners] = useState([]);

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

        setPartners(partnersWithDuplicates); // Set the updated data to state
      } catch (error) {
        console.error("Error fetching partner data:", error);
      }
    };

    fetchPartners();
  }, []);

  // Styles
  const sectionStyle = {
    position: "relative",
    padding: "40px 0",
    overflow: "hidden",
    whiteSpace: "nowrap",
    backgroundColor: "#111827", // Tailwind's bg-gray-900 color
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "16px",
    color: "white", // Text color for title matches Mission's text color
    fontSize: "24px",
    fontWeight: "bold",
  };

  const logoContainerStyle = {
    display: "flex",
    justifyContent: "center", // Center logos
    alignItems: "center",
    animation: "scroll 20s linear infinite",
    width: "200%", // Ensures continuous scroll
    marginBottom: "50px",
    backgroundColor: "#111827", // Tailwind's bg-gray-900 color
  };

  const logoWrapperStyle = {
    flex: "1", // Evenly distribute logos
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 20px", // Space out logos a little bit
  };

  const logoStyle = {
    maxWidth: "150px", // Increase the size of the logos
    maxHeight: "150px", // Increase the size of the logos
    objectFit: "contain",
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
          backgroundColor: "#111827", // Tailwind's bg-gray-900 color
          zIndex: 0,
        }}
      ></div>

      {/* Partner Section Content */}
      <div style={{ position: "relative", marginBottom: 60, zIndex: 10 }}>
        <h2 style={titleStyle}>Our Partners</h2>
      </div>

      {/* Partner Logos */}
      <div style={logoContainerStyle}>
        {partners.map((partner, index) => (
          <div key={index} style={logoWrapperStyle}>
            <img
              src={partner.logo_url}
              alt={partner.name}
              style={logoStyle}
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
