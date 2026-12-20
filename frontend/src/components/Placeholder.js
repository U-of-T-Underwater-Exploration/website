import React from "react";
import { HiOutlinePhotograph } from "react-icons/hi";

// Stand-in for a photo that hasn't been supplied yet.
// Swap it for an <img> by setting `image` on the matching entry in content.js.
const Placeholder = ({ label, className = "", tone = "dark" }) => {
  const colors =
    tone === "dark"
      ? "border-slate/30 bg-white/[0.03] text-slate"
      : "border-navy/20 bg-navy/[0.04] text-navy/60";
  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${label}`}
      className={`hatch flex flex-col items-center justify-center gap-2 border border-dashed p-4 text-center ${colors} ${className}`}
    >
      <HiOutlinePhotograph size={26} aria-hidden="true" />
      <span className="text-sm leading-snug">Photo coming soon: {label}</span>
    </div>
  );
};

export default Placeholder;
