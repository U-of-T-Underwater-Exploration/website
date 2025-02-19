import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Divisions from "../components/Divisions";
import OurTeam from "../components/AboutUs/OurTeam";
import CurrentProject from "../components/AboutUs/CurrentProject";

const AboutUs = () => (
  <div
    style={{ background: "#111827" }}
    className="relative min-h-screen overflow-hidden bg-gray-900"
  >
    <Navbar />
    <OurTeam />
    <Divisions />
    <CurrentProject />
    <Footer />
  </div>
);

export default AboutUs;
