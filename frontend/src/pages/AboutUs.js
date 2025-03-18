import React from "react";
import { Helmet } from "react-helmet";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Divisions from "../components/Divisions";
import OurTeam from "../components/AboutUs/OurTeam";
import Executives from "../components/AboutUs/Executives";
import CurrentProject from "../components/AboutUs/CurrentProject";
import OurSponsors from "../components/AboutUs/OurSponsors";
import SponsorshipPackages from "../components/AboutUs/SponsorshipPackages";

const AboutUs = () => (
  <div
    style={{ background: "#111827" }}
    className="relative min-h-screen overflow-hidden bg-gray-900"
  >
    <Helmet>
      <title>UTUX - About Us</title>
    </Helmet>
    <Navbar />
    <Executives />
    <OurTeam />
    <Divisions />
    <CurrentProject />
    <OurSponsors />
    <SponsorshipPackages />
    <Footer />
  </div>
);

export default AboutUs;
