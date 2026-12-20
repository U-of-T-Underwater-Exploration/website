/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // UTUX palette — named after the water column, surface to deep
        mist: "#E6EEF2", // surface: light sections
        shallow: "#CFDDE6", // just below the surface
        lake: "#3A7CA5", // mid-water accent, links on light
        navy: "#0D3554", // brand navy (from the sponsorship package)
        deep: "#0A2840", // between navy and abyss
        abyss: "#061726", // deepest background
        slate: "#9FB3C2", // muted text + rules on dark
        buoy: "#F5B841", // hi-vis signal: CTAs and the depth readout only
      },
      fontFamily: {
        display: ['"Saira Condensed"', "Arial Narrow", "sans-serif"],
        body: ['"Atkinson Hyperlegible"', "system-ui", "sans-serif"],
      },
      fontSize: {
        // Modular scale (~1.333) for display type
        "d-1": ["clamp(3rem, 7.5vw, 6.5rem)", { lineHeight: "0.92", letterSpacing: "-0.01em" }],
        "d-2": ["clamp(2.25rem, 4.5vw, 3.75rem)", { lineHeight: "1", letterSpacing: "-0.005em" }],
        "d-3": ["clamp(1.6rem, 2.6vw, 2.25rem)", { lineHeight: "1.05" }],
        "d-4": ["1.375rem", { lineHeight: "1.15" }],
      },
      maxWidth: {
        measure: "68ch",
      },
    },
  },
  plugins: [],
};
