import React from "react";
import uoftLogo from "../../assets/uoft.png";
import ubcLogo from "../../assets/ubc.png";
import totaleto from "../../assets/totaleto.png";

// Partner data for easy scalability
const partnerData = [
  { src: uoftLogo, alt: "University of Toronto" },
  { src: totaleto, alt: "Total ETO" },
  { src: ubcLogo, alt: "University of British Columbia" },
  { src: uoftLogo, alt: "University of Toronto" },
  { src: totaleto, alt: "Total ETO" },
  { src: ubcLogo, alt: "University of British Columbia" },
];

const Partners = () => {
  // Styles
  const sectionStyle = {
    position: "relative",
    padding: "40px 0",
    overflow: "hidden",
    whiteSpace: "nowrap",
    backgroundColor: "#1a202c", // Matches the bg-gray-900 from Tailwind CSS
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "16px",
    color: "white",
    fontSize: "24px",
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
    maxWidth: "100px",
    maxHeight: "100px",
    objectFit: "contain",
    borderRadius: "50%",
    filter: "grayscale(1)",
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
          backgroundColor: "#1a202c", // Matches Mission's dark blue background
          zIndex: 0,
        }}
      ></div>

      {/* Partner Section Content */}
      <div style={{ position: "relative", marginBottom: 60, zIndex: 10 }}>
        <h2 style={titleStyle}>Our Partners</h2>
      </div>

      {/* Partner Logos */}
      <div style={logoContainerStyle}>
        {partnerData.map((partner, index) => (
          <div key={index} style={logoWrapperStyle}>
            <img src={partner.src} alt={partner.alt} style={logoStyle} />
          </div>
        ))}

        {/* Duplicate Logos for Continuous Scrolling */}
        {partnerData.map((partner, index) => (
          <div key={`duplicate-${index}`} style={logoWrapperStyle}>
            <img src={partner.src} alt={partner.alt} style={logoStyle} />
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
