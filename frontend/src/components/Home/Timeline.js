import React, { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { MdEngineering } from "react-icons/md";

const placeholderImage = "https://via.placeholder.com/100";

const milestones = [
  {
    id: 1,
    title: "Project Initiation",
    date: "January 2020",
    image: placeholderImage,
    description:
      "The project was officially kicked off with the assembly of the core team and the establishment of the initial project roadmap.",
  },
  {
    id: 2,
    title: "First Prototype",
    date: "June 2020",
    image: placeholderImage,
    description:
      "Developed the first working prototype, showcasing the core functionalities and receiving initial feedback from stakeholders.",
  },
  {
    id: 3,
    title: "Beta Launch",
    date: "December 2020",
    image: placeholderImage,
    description:
      "Released the beta version to a select group of users for testing, leading to valuable insights and improvements.",
  },
  {
    id: 4,
    title: "Official Release",
    date: "April 2021",
    image: placeholderImage,
    description:
      "Launched the official version of the product, marking a significant milestone in the project's journey.",
  },
  {
    id: 5,
    title: "Expansion Phase",
    date: "October 2021",
    image: placeholderImage,
    description:
      "Initiated the expansion phase, targeting new markets and enhancing the product with additional features based on user feedback.",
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
        <h2 className="text-[32px] font-extrabold text-center text-blue-400 mb-20 text-shadow-lg">
          Our Journey
        </h2>

        <div className="relative flex flex-col lg:flex-row items-center">
          {/* Glowing Timeline Line */}

          <div className="flex flex-col lg:flex-row items-center w-full">
            {milestones.map((milestone, index) => (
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
                    <span className="text-gray-400 text-xs flex items-center">
                      <FaCalendarAlt className="mr-2" />
                      {milestone.date}
                    </span>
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
