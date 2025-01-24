import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = ({ color = "blue-950" }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  // Mapping known colors for hover effects
  const hoverColors = {
    white: "hover:text-gray-300",
    "blue-950": "hover:text-blue-800",
    "red-600": "hover:text-red-500",
    "green-500": "hover:text-green-400",
  };

  return (
    <header className="absolute top-0 left-0 w-full z-20">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div>
          <Link to="/" className={`text-${color} text-2xl font-bold transition duration-300`}>
            UTUX
          </Link>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex space-x-6">
            {[
              { path: "/", label: "Home" },
              { path: "/about-us", label: "About Us" },
              { path: "/contact", label: "Contact" },
              { path: "/events", label: "Events" },
            ].map(({ path, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={`text-${color} ${hoverColors[color] || "hover:opacity-80"} transition duration-300 ${
                    currentPath === path ? `border-b-2 border-${color}` : ""
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
