import React from "react";
import { divisions } from "../content";
import Placeholder from "./Placeholder";

// `detailed` adds what each division is working on now and next (About page).
const Divisions = ({ title = "Four divisions, one vehicle", intro, detailed = false }) => (
  <section className="bg-navy py-20 text-white md:py-28">
    <div className="wrap">
      <div className="max-w-measure">
        <h2 className="text-d-2">{title}</h2>
        {intro && <p className="mt-5 text-white/80">{intro}</p>}
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
        {divisions.map((d) => (
          <li key={d.key} className="flex flex-col">
            {d.image ? (
              <img
                src={d.image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[3px] object-cover"
              />
            ) : (
              <Placeholder label={d.name} className="aspect-[4/3] w-full rounded-[3px]" />
            )}
            <h3 className="mt-5 border-t border-white/25 pt-4 text-d-4">{d.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">{d.body}</p>
            {detailed && (
              <dl className="mt-5 space-y-3 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-display font-semibold text-buoy">Working on now</dt>
                  <dd className="text-white/75">{d.now}</dd>
                </div>
                <div>
                  <dt className="font-display font-semibold text-buoy">This year</dt>
                  <dd className="text-white/75">{d.next}</dd>
                </div>
              </dl>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Divisions;
