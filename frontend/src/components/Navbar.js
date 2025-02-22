import React from "react";
import { Link } from "react-router-dom";

// Conditional logo path based on the textColor prop
const logo = (textColor) => {
  if (textColor === "black") {
    return "logo_black.png";  // Black logo image
  }
  return "logo.png";  // Default (white) logo image
};

const Navbar = ({ textColor = "white" }) => (
  <div className="absolute top-0 left-0 w-full z-20">
    <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      {/* Logo */}
      <div>
        <Link to="/" className={`text-${textColor} text-2xl font-bold`}>
          <img className="w-20 h-full" src={logo(textColor)} alt="UTUX" />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav>
        <ul className="flex space-x-6">
          <li>
            <Link
              to="/"
              className={`text-${textColor} hover:text-gray-300 transition duration-300`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about-us"
              className={`text-${textColor} hover:text-gray-300 transition duration-300`}
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`text-${textColor} hover:text-gray-300 transition duration-300`}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/events"
              className={`text-${textColor} hover:text-gray-300 transition duration-300`}
            >
              Events
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  </div>
);

export default Navbar;
