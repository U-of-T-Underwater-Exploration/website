import React from "react";

import { FaBolt, FaCogs, FaFileCode, FaCodepen } from "react-icons/fa";

const Divisions = () => (
  <section className="relative py-40 text-white bg-gray-900">
    <div className="relative z-10 max-w-7xl mx-auto text-center">
      <h2 className="text-4xl text-blue-400 font-extrabold text-shadow-lg mb-20">
        Divisions
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Card 1 */}
        <div
          style={{
            backgroundColor: "#1a202c",
            boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
          }}
          className="p-6 relative overflow-hidden bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center justify-end w-full">
            <div
              style={{
                background: "#262e409f",
                border: "1px solid #303a52",
                boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
              }}
              className="relative right-01 z-50 w-20 h-20 rounded-xl flex items-center justify-center"
            >
              <FaBolt className="w-30 h-full" />
            </div>
          </div>

          <div
            style={{
              height: "100px",
              width: "100px",
              position: "absolute",
              top: "0",
              left: "0",
              background: "radial-gradient(blue, #658ff0)",
              filter: "blur(80px)",
            }}
            className="glow-effect"
          ></div>

          <div className="mt-10">
            <h2 className="text-xl text-left font-semibold mb-2 text-shadow-sm">
              Electronics & Sensor Integration
            </h2>
            <p className="text-gray-300 text-left text-shadow-sm">
              The electronics division is in charge of power distribution, PCB
              design, and wiring of the vehicle. This division is also
              responsible for the testing of sensors and hardware debugging.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            backgroundColor: "#1a202c",
            boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
          }}
          className="p-6 relative overflow-hidden bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center justify-end w-full">
            <div
              style={{
                background: "#262e409f",
                border: "1px solid #303a52",
                boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
              }}
              className="relative z-50 w-20 h-20 rounded-xl flex items-center justify-center"
            >
              <FaCogs style={{ width: "100%", height: "30%" }} />
            </div>
          </div>

          <div
            style={{
              height: "100px",
              width: "100px",
              position: "absolute",
              bottom: "0",
              right: "0",
              background: "radial-gradient(blue, #658ff0)",
              filter: "blur(80px)",
            }}
            className="glow-effect"
          ></div>

          <div className="mt-10">
            <h2 className="text-xl text-left font-semibold mb-2 text-shadow-sm">
              Propulsion & Controls
            </h2>
            <p className="text-gray-300 text-left text-shadow-sm">
              The propulsion division is in charge of maneuvring part of the
              vehicle. They research, design, prototype, and optimize for the
              best propulsion type for the vehicle.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div
          style={{
            backgroundColor: "#1a202c",
            boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
          }}
          className="p-6 relative overflow-hidden bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center justify-end w-full">
            <div
              style={{
                background: "#262e409f",
                border: "1px solid #303a52",
                boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
              }}
              className="relative z-50 w-20 h-20 rounded-xl flex items-center justify-center"
            >
              <FaFileCode style={{ width: "100%", height: "35%" }} />
            </div>
          </div>

          <div
            style={{
              height: "100px",
              width: "100px",
              position: "absolute",
              top: "0",
              left: "0",
              background: "radial-gradient(blue, #658ff0)",
              filter: "blur(80px)",
            }}
            className="glow-effect"
          ></div>

          <div className="mt-10">
            <h2 className="text-xl text-left font-semibold mb-2 text-shadow-sm">
              Software & Control
            </h2>
            <p className="text-gray-300 text-left text-shadow-sm">
              The software division is responsible for all functional code
              regarding the pilot, working with ROS2 and BlueOS. This includes
              sensor interfacing, controlling thrusters, odometry,
              stabilization, and control systems.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div
          style={{
            backgroundColor: "#1a202c",
            boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
          }}
          className="p-6 relative overflow-hidden bg-opacity-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center justify-end w-full">
            <div
              style={{
                background: "#262e409f",
                border: "1px solid #303a52",
                boxShadow: "0px 10px 35px -14px rgba(0,0,0,0.75)",
              }}
              className="relative z-50 w-20 h-20 rounded-xl flex items-center justify-center"
            >
              <FaCodepen style={{ width: "100%", height: "35%" }} />
            </div>
          </div>

          <div
            style={{
              height: "100px",
              width: "100px",
              position: "absolute",
              top: "0",
              right: "0",
              background: "radial-gradient(blue, #658ff0)",
              filter: "blur(80px)",
            }}
            className="glow-effect"
          ></div>

          <div className="mt-10">
            <h2 className="text-xl text-left font-semibold mb-2 text-shadow-sm">
              Hull Structures & Simulation
            </h2>
            <p className="text-gray-300 text-left text-shadow-sm">
              The hull division is in charge of the design, analysis via finite
              element analysis & computational fluid dynamics and manufacturing
              of the inner and outer hull of the submersible.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Divisions;