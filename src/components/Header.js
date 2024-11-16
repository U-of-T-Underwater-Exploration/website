import React from 'react';

const Header = () => (
  <header className="absolute top-0 left-0 w-full z-20">
    <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      {/* Logo */}
      <div>
        <a href="/" className="text-white text-2xl font-bold">
          UTUX
        </a>
      </div>

      {/* Navigation Links */}
      <nav>
        <ul className="flex space-x-6">
          <li>
            <a href="/" className="text-white hover:text-gray-300 transition duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="text-white hover:text-gray-300 transition duration-300">
              About Us
            </a>
          </li>
          <li>
            <a href="/contact" className="text-white hover:text-gray-300 transition duration-300">
              Contact
            </a>
          </li>
          <li>
            <a href="/events" className="text-white hover:text-gray-300 transition duration-300">
              Events
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;
