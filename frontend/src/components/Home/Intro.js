import React from "react";
import { intro, whyUtux } from "../../content";

const Intro = () => (
  <section className="bg-mist py-20 md:py-28">
    <div className="wrap">
      <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-d-2 text-navy">{intro.title}</h2>
          <blockquote className="mt-8 border-l-4 border-lake pl-5">
            <p className="font-display text-d-4 font-medium leading-snug text-navy">
              “{intro.quote.text}”
            </p>
            <footer className="mt-2 text-sm text-navy/70">{intro.quote.by}</footer>
          </blockquote>
          <div className="mt-8 max-w-measure space-y-4 text-navy/85">
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <figure className="lg:mt-3">
          <img
            src={intro.image}
            alt={intro.imageAlt}
            loading="lazy"
            className="aspect-[15/7] w-full rounded-[3px] object-cover"
          />
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t-2 border-navy pt-5">
            {intro.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-d-3 font-bold text-navy">{f.value}</dd>
                <dd className="mt-1 text-sm leading-snug text-navy/70">{f.label}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>

      {/* The cost comparison from the sponsorship package */}
      <div className="mt-20 grid gap-8 rounded-[3px] bg-navy p-8 text-white md:p-12 lg:grid-cols-[1.1fr_1fr_1fr] lg:items-end">
        <h2 className="text-d-3">{whyUtux.title}</h2>
        <div className="border-t border-white/25 pt-4">
          <p className="font-display text-d-2 font-bold text-slate">
            {whyUtux.commercial.value}
          </p>
          <p className="mt-1 text-white/75">{whyUtux.commercial.label}</p>
        </div>
        <div className="border-t-2 border-buoy pt-4">
          <p className="font-display text-d-2 font-bold text-buoy">{whyUtux.ours.value}</p>
          <p className="mt-1 text-white/75">UTUX: {whyUtux.ours.label}</p>
        </div>
      </div>
    </div>
  </section>
);

export default Intro;
