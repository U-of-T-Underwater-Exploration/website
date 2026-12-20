import React, { useContext, useEffect } from "react";
import GeneralContext from "../context/GeneralContext";

// Transparent logos (PNG/SVG/WebP) are shown as white silhouettes for a consistent strip.
// Logos with their own background (JPG) keep their colours on a white plate.
const keepsColour = (s) => /\.jpe?g($|\?)/i.test(s.logo_url || "");

export const Logo = ({ sponsor, size = "md" }) => {
  const box = size === "lg" ? "h-24 w-56" : "h-16 w-40";
  const coloured = keepsColour(sponsor);
  if (!sponsor.logo_url) {
    // No logo file yet: show the name as a wordmark on the same footprint
    const plate = (
      <span className={`flex items-center justify-center rounded-[3px] border border-white/25 px-3 font-display text-2xl font-semibold text-white ${box}`}>
        {sponsor.name}
      </span>
    );
    return sponsor.website ? (
      <a href={sponsor.website} target="_blank" rel="noopener noreferrer" className="inline-flex">{plate}</a>
    ) : (
      plate
    );
  }
  // Height is fixed and width follows the logo, so wide wordmarks and square marks look balanced
  const height = size === "lg" ? "h-20" : "h-14";
  const img = (
    <span className={`flex items-center rounded-[3px] ${height} ${coloured ? "bg-white p-2" : ""}`}>
      <img
        src={sponsor.logo_url}
        alt={sponsor.name}
        className={`h-full w-auto max-w-[min(240px,70vw)] object-contain ${coloured ? "" : "brightness-0 invert"}`}
      />
    </span>
  );
  return sponsor.website ? (
    <a href={sponsor.website} target="_blank" rel="noopener noreferrer" className="inline-flex transition-transform hover:-translate-y-0.5">
      {img}
    </a>
  ) : (
    img
  );
};

export const useSponsors = () => {
  const { sponsors, fetchSponsors } = useContext(GeneralContext);
  useEffect(() => {
    fetchSponsors();
    // eslint-disable-next-line
  }, []);
  return sponsors;
};

const SponsorLogos = () => {
  const sponsors = useSponsors();
  if (!sponsors.data.length) return <div className="h-20" aria-busy="true" />;
  return (
    <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
      {sponsors.data.map((s) => (
        <li key={s.name}>
          <Logo sponsor={s} />
        </li>
      ))}
    </ul>
  );
};

export default SponsorLogos;
