import React, { useEffect, useState } from "react";

// The site's signature element: a depth ruler on the left edge.
// Scrolling the page "dives" from 0 m to MAX_DEPTH m — UTUX's Lake Ontario target depth.
const MAX_DEPTH = 250;

const DepthRuler = () => {
  const [depth, setDepth] = useState(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const frac = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setDepth(Math.round(frac * MAX_DEPTH));
      setOffset(window.scrollY % 50);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => window.scrollTo({ top: 0 });
  const readout = (
    <>
      <span className="tabular-nums">{depth}</span>
      <span className="ml-0.5 text-[0.7em] text-buoy/70">m</span>
    </>
  );

  return (
    <>
      {/* Desktop: full-height ruler */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-30 hidden w-16 overflow-hidden lg:block"
      >
        <div
          className="ruler-ticks absolute right-3 top-0 h-[200vh] w-6 text-slate/60"
          style={{ transform: `translateY(${-offset}px)` }}
        />
      </div>
      <button
        type="button"
        onClick={toTop}
        title="Back to the surface"
        aria-label={`Depth ${depth} metres. Back to top`}
        className="fixed left-0 top-1/2 z-30 hidden -translate-y-1/2 items-baseline rounded-r-[3px] bg-navy py-1.5 pl-2 pr-2.5 font-display text-xl font-semibold text-buoy shadow-lg lg:flex"
      >
        {readout}
      </button>

      {/* Mobile: compact readout that doubles as back-to-top */}
      {depth > 4 && (
        <button
          type="button"
          onClick={toTop}
          aria-label={`Depth ${depth} metres. Back to top`}
          className="fixed bottom-5 right-5 z-30 flex items-baseline rounded-[3px] bg-navy px-3 py-2 font-display text-lg font-semibold text-buoy shadow-lg lg:hidden"
        >
          {readout}
        </button>
      )}
    </>
  );
};

export default DepthRuler;
