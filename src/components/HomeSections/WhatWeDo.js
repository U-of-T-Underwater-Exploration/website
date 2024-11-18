import React from "react";
import card1 from "../../assets/card1.png";
import card2 from "../../assets/card2.png";
import card3 from "../../assets/card3.png";

const WhatWeDo = () => (
  <section className="relative py-40 text-white">
    {/* Background Color */}
    <div className="absolute inset-0 w-full h-full bg-gray-900 z-0"></div>

    {/* What We Do Section Content */}
    <div className="relative z-10 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-shadow-lg mb-6">What We Do</h2>
      <p className="text-gray-300 mb-8 text-shadow-sm">
        At UTUX, we combine innovation and collaboration to tackle underwater
        exploration challenges. Here's how we do it.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="p-6 bg-black bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <img
            src={card1}
            alt="Research"
            className="w-full h-40 object-contain mb-4"
          />
          <h3 className="text-xl font-semibold mb-2 text-shadow-sm">
            Research & Development
          </h3>
          <p className="text-gray-300 text-shadow-sm">
            We design and develop innovative underwater technologies, pushing
            the boundaries of what’s possible.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 bg-black bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <img
            src={card2}
            alt="Education"
            className="w-full h-40 object-contain mb-4"
          />
          <h3 className="text-xl font-semibold mb-2 text-shadow-sm">
            Hands-On Learning
          </h3>
          <p className="text-gray-300 text-shadow-sm">
            Through workshops and projects, students gain practical experience
            in engineering and design.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 bg-black bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <img
            src={card3}
            alt="Community"
            className="w-full h-40 object-contain mb-4"
          />
          <h3 className="text-xl font-semibold mb-2 text-shadow-sm">
            Collaboration
          </h3>
          <p className="text-gray-300 text-shadow-sm">
            Partnering with industry leaders and academic institutions to drive
            impactful innovation.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default WhatWeDo;
