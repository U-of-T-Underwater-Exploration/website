import React from "react";

import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";

const Footer = () => (
  <footer
    className="relative z-10 text-white py-5"
    style={{
      backgroundColor: "#1a202c", // Dark blue background
    }}
  >
    <div className="max-w-6xl mx-auto px-2">
      <div className="flex min-h-40 flex-col md:flex-row justify-between items-center">
        <div className="">
          <img className="w-40 h-full m-10" src="logo.png" alt="UTUX"></img>
        </div>

        {/* Contact Info */}
        <div className="text-center md:text-right">
          <h1 className="text-xl font-semibold mb-4">Connect with us </h1>
          <div className="socials flex items-center justify-end">
            <a
              href="https://www.instagram.com/utuxuoft/"
              target="_blank"
              rel="noopener noreferrer"
              className="social h-10 w-10 mx-3 flex rounded-lg items-center justify-center cursor-pointer bg-[#222939] hover:bg-transparent ease-in duration-200"
            >
              <FaInstagram className="h-full w-6" />
            </a>
            <a
              href="https://www.linkedin.com/company/utux/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="social h-10 w-10 mx-3 flex rounded-lg items-center justify-center cursor-pointer bg-[#222939] hover:bg-transparent ease-in duration-200"
            >
              <FaLinkedin className="h-full w-6" />
            </a>
            <a
              href="mailto:contact@utux.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="social h-10 w-10 mx-3 mr-0 flex rounded-lg items-center justify-center cursor-pointer bg-[#222939] hover:bg-transparent ease-in duration-200"
            >
              <MdOutlineAlternateEmail className="h-full w-6" />
            </a>
          </div>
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
