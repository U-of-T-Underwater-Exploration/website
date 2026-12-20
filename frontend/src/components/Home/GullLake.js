import React from "react";
import { gullLake } from "../../content";

export const PhaseTrack = ({ phases, current, tone = "light" }) => {
  const done = tone === "light" ? "bg-navy" : "bg-slate";
  const todo = tone === "light" ? "bg-navy/20" : "bg-white/15";
  const text = tone === "light" ? "text-navy" : "text-white";
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4" aria-label="Project phases">
      {phases.map((p, i) => {
        const isCurrent = i === current;
        return (
          <li key={p.name} aria-current={isCurrent ? "step" : undefined}>
            <div className={`h-1.5 rounded-full ${i <= current ? (isCurrent ? "bg-buoy" : done) : todo}`} />
            <p className={`mt-3 font-display text-sm font-medium ${text} opacity-70`}>Phase {i + 1}</p>
            <p className={`font-display text-d-4 font-semibold ${text}`}>{p.name}</p>
            {isCurrent && (
              <p className={`mt-1 text-sm font-bold ${tone === "light" ? "text-[#8a5f00]" : "text-buoy"}`}>
                In progress
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
};

const GullLake = () => {
  const [aerial, boat] = gullLake.images;
  return (
    <section className="bg-shallow py-20 md:py-28">
      <div className="wrap">
        <h2 className="max-w-[18ch] text-d-2 text-navy">{gullLake.title}</h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="relative pb-10 sm:pb-14">
            <img
              src={aerial.src}
              alt={aerial.alt}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[3px] object-cover"
            />
            <img
              src={boat.src}
              alt={boat.alt}
              loading="lazy"
              className="absolute bottom-0 right-0 aspect-[12/5] w-[62%] rounded-[3px] border-[6px] border-shallow object-cover"
            />
          </div>

          <div>
            <h3 className="text-d-4 text-navy">The context</h3>
            <div className="mt-2 max-w-measure space-y-4 text-navy/85">
              {gullLake.context.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h3 className="mt-8 text-d-4 text-navy">What we're delivering</h3>
            <p className="mt-2 max-w-measure text-navy/85">{gullLake.deliverable}</p>
            <ul className="mt-5 grid grid-cols-2 border-t border-navy/25">
              {gullLake.measures.map((m) => (
                <li key={m} className="border-b border-navy/25 py-2.5 pr-3 text-[15px] text-navy">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <PhaseTrack phases={gullLake.phases} current={gullLake.currentPhase} />
        </div>
      </div>
    </section>
  );
};

export default GullLake;
