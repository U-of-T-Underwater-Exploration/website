import React from "react";
import { descent } from "../../content";

const Descent = () => (
  <section className="bg-gradient-to-b from-deep to-abyss py-20 text-white md:py-28">
    <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="text-d-2">{descent.title}</h2>
        <p className="mt-5 max-w-[46ch] text-white/80">{descent.body}</p>
      </div>

      <ol className="relative border-l border-slate/40">
        {descent.stops.map((s) => (
          <li key={s.name} className="relative pb-14 pl-10 last:pb-0 md:pl-14">
            <span className="absolute -left-px top-0 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-deep font-display text-lg font-semibold text-buoy ring-1 ring-slate/50">
              {s.depth}
            </span>
            <h3 className="text-d-3">{s.name}</h3>
            <p className="mt-3 max-w-[50ch] text-white/75">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Descent;
