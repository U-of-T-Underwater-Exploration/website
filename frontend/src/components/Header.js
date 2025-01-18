import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <header className="absolute top-0 left-0 w-full z-20">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div>
          <Link to="/" className="text-blue-950 text-2xl font-bold">
            UTUX
          </Link>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link
                to="/"
                className={`text-blue-950 hover:text-blue-900 transition duration-300 ${
                  currentPath === "/" ? "border-b-2 border-blue-950" : ""
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                className={`text-blue-950 hover:text-blue-900 transition duration-300 ${
                  currentPath === "/about-us" ? "border-b-2 border-blue-950" : ""
                }`}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`text-blue-950 hover:text-blue-900 transition duration-300 ${
                  currentPath === "/contact" ? "border-b-2 border-blue-950" : ""
                }`}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/events"
                className={`text-blue-950 hover:text-blue-900 transition duration-300 ${
                  currentPath === "/events" ? "border-b-2 border-blue-950" : ""
                }`}
              >
                Events
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
