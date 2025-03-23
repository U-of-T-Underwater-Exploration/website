import React, { useState } from "react";
import { MdEngineering } from "react-icons/md";

const placeholderImage = "https://via.placeholder.com/100";

const milestones = [
  {
    id: 1,
    title: "Autonomous UUV",
    image: placeholderImage,
    description:
      "Making our UUV fully autonomous, complete with an underwater recharging station and the ability to regularly monitor lakes year round.",
  },
  {
    id: 2,
    title: "Lake Ontario Exploration",
    image: placeholderImage,
    description:
      "Exploring the depths of Lake Ontario (up to 250 meters), to  gather sediment samples and analyze water quality.",
  },
  {
    id: 3,
    title: "Ocean Drones",
    image: placeholderImage,
    description:
      "Transitioning to tether-less ocean drones for sample collection and tracking wildlife migration.",
  },
  {
    id: 4,
    title: "Future",
    image: placeholderImage,
    description:
      "With a growing team of over 200 enthusiastic engineers, UTUX is shaping the future of underwater exploration.",
  },
];

const Timeline = () => {
  const [activeMilestone, setActiveMilestone] = useState(null);

  const handleMouseEnter = (id) => {
    setActiveMilestone(id);
  };

  const handleMouseLeave = () => {
    setActiveMilestone(null);
  };

  return (
    <section className="relative py-20 bg-gray-900 text-white">
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-blue-950 via-gray-800 to-gray-900 z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <h2 className="text-[36px] font-extrabold text-center text-blue-400 mb-20 text-shadow-lg">
          Our Journey
        </h2>

        <div className="relative flex flex-col lg:flex-row items-center">
          {/* Glowing Timeline Line */}

          <div className="flex items-center justify-center w-full">
            {milestones.map((milestone) => (
              <div
                key={milestone.id}
                className="relative flex flex-col items-center mb-12 lg:mb-0 lg:w-1/5 group"
                onMouseEnter={() => handleMouseEnter(milestone.id)}
                onMouseLeave={handleMouseLeave}
              >
                <div
                  style={{
                    backgroundColor: "#121928",
                    border: "1px solid #2a303e",
                  }}
                  className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg group-hover:shadow-gray-700/50 transition-all`}
                >
                  <MdEngineering
                    style={{
                      fontSize: 32,
                    }}
                  />
                </div>

                {/* Connecting Line */}
                <div
                  style={{
                    background: "linear-gradient(#121928, transparent)",
                  }}
                  className="hidden lg:block w-1 h-24"
                ></div>

                {/* Tooltip Details */}
                {activeMilestone === milestone.id && (
                  <div className="absolute top-32 lg:top-24 left-1/2 transform -translate-x-1/2 w-72 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="text-xl font-semibold text-white-400">
                        {milestone.title}
                      </h3>
                    </div>
                    <p className="text-gray-400 text-sm mb-3">
                      {milestone.description}
                    </p>
                  </div>
                )}

                <h4 className="mt-4 text-center text-lg font-medium">
                  {milestone.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
