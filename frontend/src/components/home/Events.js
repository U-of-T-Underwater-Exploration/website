import React from "react";
import { events, eventsNote } from "../../content";
import Placeholder from "../Placeholder";

// "2027-01" counts as the whole month; "2026-12-09" as that day.
const endOf = (date) => {
  const [y, m, d] = date.split("-").map(Number);
  return d ? new Date(y, m - 1, d, 23, 59) : new Date(y, m, 0, 23, 59);
};

export const splitEvents = (now = new Date()) => {
  const upcoming = events
    .filter((e) => e.ongoing || endOf(e.date) >= now)
    .sort((a, b) => (a.ongoing ? -1 : b.ongoing ? 1 : endOf(a.date) - endOf(b.date)));
  const recent = events
    .filter((e) => !e.ongoing && endOf(e.date) < now)
    .sort((a, b) => endOf(b.date) - endOf(a.date));
  return { upcoming, recent };
};

const Events = () => {
  const { upcoming, recent } = splitEvents();
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-d-2 text-navy">Out in the community</h2>

        {upcoming.length > 0 && (
          <div className="mt-12">
            <h3 className="text-d-4 text-navy">Coming up</h3>
            <ul className="mt-4 border-t-2 border-navy">
              {upcoming.map((e) => (
                <li
                  key={e.name}
                  className="grid gap-1 border-b border-navy/20 py-5 md:grid-cols-[11rem_16rem_1fr] md:gap-8"
                >
                  <p className="font-display text-lg font-semibold text-lake">{e.when}</p>
                  <p className="font-display text-d-4 font-semibold text-navy">{e.name}</p>
                  <p className="max-w-measure text-navy/80">{e.body}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {recent.length > 0 && (
          <div className="mt-16">
            <h3 className="text-d-4 text-navy">Where we've been</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {recent.map((e) => (
                <li key={e.name}>
                  {e.image ? (
                    <img
                      src={e.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-[3px] object-cover"
                    />
                  ) : (
                    <Placeholder label={e.name} tone="light" className="aspect-[16/10] w-full rounded-[3px]" />
                  )}
                  <p className="mt-4 text-sm text-navy/65">{e.when}</p>
                  <p className="font-display text-d-4 font-semibold text-navy">{e.name}</p>
                  <p className="mt-2 text-[15px] text-navy/80">{e.body}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-12 text-sm text-navy/65">{eventsNote}</p>
      </div>
    </section>
  );
};

export default Events;
