import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="text-lg mb-6">
          UTUX is dedicated to exploring the depths of underwater innovation.
          Our mission is to design, build, and operate unmanned underwater
          vehicles (UUVs) for research, exploration, and development.
        </p>
        <p className="text-lg">
          Our team is a collective of passionate individuals from various
          disciplines, united by a shared vision of pushing the boundaries of
          underwater technology. We aim to create UUVs that are not only
          efficient but also environmentally sustainable, contributing to the
          advancement of marine science and engineering.
        </p>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;