import React, { useEffect, useContext } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

import GeneralContext from "../../context/GeneralContext";
import Loader from "../Loader";

import uoftLogo from "../../assets/uoft.png"; // Import the uoft.png logo

// Partner Section Component
const Partners = () => {
  const { fetchSponsors, sponsors } = useContext(GeneralContext);

  // Fetch partner data from the API
  useEffect(() => {
    fetchSponsors();
    //eslint-disable-next-line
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
    margin: "0px 200px",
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
        <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-20">
          Our Partners
        </h2>
      </div>

      {/* Partner Logos */}
      <div className="flex justify-center items-center h-[130px]">
        {sponsors?.length ? (
          <div
            style={{ ...logoContainerStyle, position: "relative", zIndex: 10 }}
          >
            {[...sponsors, ...sponsors]?.map((partner, index) => (
              <div key={index} style={logoWrapperStyle}>
                <LazyLoadImage
                  src={partner.logo_url}
                  alt={partner.name}
                  effect="opacity"
                  style={{
                    ...logoStyle,
                    filter:
                      partner.logo_url === uoftLogo
                        ? "grayscale(1)"
                        : "invert(1) brightness(1000%) grayscale(1)",
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <Loader />
        )}
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-20%);
          }
        }
      `}</style>
    </section>
  );
};

export default Partners;
