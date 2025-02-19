import React from "react";
import bestech from "../../assets/sponsors/bestech.png";
import gus from "../../assets/sponsors/gus.jpg";
import totaleto from "../../assets/sponsors/totaleto.png";

// Partner data for easy scalability
const partnerData = [
  { src: bestech, alt: "Bestech" },
  { src: totaleto, alt: "Total ETO" },
  { src: gus, alt: "Gus" },
  { src: bestech, alt: "Bestech" },
  { src: totaleto, alt: "Total ETO" },
  { src: gus, alt: "Gus" },
  { src: bestech, alt: "Bestech" },
  { src: totaleto, alt: "Total ETO" },
  { src: gus, alt: "Gus" },
  { src: bestech, alt: "Bestech" },
  { src: totaleto, alt: "Total ETO" },
  { src: gus, alt: "Gus" },
];

const Partners = () => {
  // Styles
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
    filter: "grayscale(1)",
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
