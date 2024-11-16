import React from 'react';

const Mission = () => (
  <section className="relative py-40 bg-black">
    {/* Background Color */}
    <div className="absolute inset-0 w-full h-full bg-black z-0"></div>

    {/* Content */}
    <div className="relative z-10 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-shadow-lg text-white">Our Mission</h2>
      <p className="text-gray-200 mt-4 text-shadow-sm">
        At UTUX, we believe in pushing the boundaries of underwater exploration...
      </p>
      {/* Add more content as needed */}
    </div>
  </section>
);

export default Mission;
