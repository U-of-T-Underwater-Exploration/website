import React from "react";

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center">
    {/* Background Video */}
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
      <video
        id="background-video"
        className="w-full h-full object-cover pointer-events-none blur-md"
        src="/HeroVideo.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ transform: "scale(3.18)" }}
        title="UTUX Hero Background Video"
      />
    </div>

    {/* Semi-Transparent Overlay */}
    <div className="absolute inset-0 w-full h-full bg-black opacity-50 z-1"></div>

    {/* Content */}
    <div className="relative z-10 text-center px-4">
      <h1 className="text-5xl font-bold tracking-tight text-shadow-lg text-white">
        University of Toronto Underwater Exploration
      </h1>
      <p className="mt-4 text-xl text-shadow-sm text-slate-400">
        Innovation Below The Surface 🔬🐳
      </p>
      <p className="mt-1 text-lg text-shadow-sm text-slate-400">
        Student-led, research-focused, and dedicated to hands-on engineering and
        design.
      </p>
    </div>

    <div className="absolute bottom-0 w-full h-40 z-10 bg-gradient-to-t from-gray-900"></div>
  </section>
);

export default Hero;
