import React from "react";

const Footer = () => (
  <footer
    className="relative z-10 text-white py-8"
    style={{
      backgroundColor: "#1a202c", // Dark blue background
    }}
  >
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center">
        {/* Navigation Links */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h4 className="text-lg font-semibold mb-2">Navigate</h4>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-gray-400 transition duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-gray-400 transition duration-300">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-gray-400 transition duration-300">
                Contact
              </a>
            </li>
            <li>
              <a href="/events" className="hover:text-gray-400 transition duration-300">
                Events
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media Links */}
        <div className="text-center mb-4 md:mb-0">
          <h4 className="text-lg font-semibold mb-2">Connect with Us</h4>
          <div className="flex space-x-4 justify-center">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition duration-300"
            >
              <i className="fab fa-linkedin fa-lg"></i>
            </a>
            <a
              href="https://discord.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition duration-300"
            >
              <i className="fab fa-discord fa-lg"></i>
            </a>
            <a
              href="https://www.instagram.com/utuxuoft/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition duration-300"
            >
              <i className="fab fa-instagram fa-lg"></i>
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-center md:text-right">
          <h4 className="text-lg font-semibold mb-2">Contact</h4>
          <p>
            <a
              href="mailto:execdirector@utux.ca"
              className="hover:text-gray-400 transition duration-300"
            >
              execdirector@utux.ca
            </a>
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} UTUX. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
