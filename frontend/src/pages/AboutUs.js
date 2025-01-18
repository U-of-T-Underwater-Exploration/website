import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AboutUs = () => (
  <div className="relative min-h-screen flex flex-col">
    {/* Include the existing Header */}
    <Header />

    {/* Main Content */}
    <main className="flex-grow p-8">
      <h1 className="text-3xl font-bold">About Us</h1>
      <p className="mt-4">
        We are a student-led underwater exploration club based at the University
        of Toronto.
      </p>
    </main>

    {/* Include the existing Footer */}
    <Footer />
  </div>
);

export default AboutUs;
