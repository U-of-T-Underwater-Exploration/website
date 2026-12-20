import React from "react";
import { Link } from "react-router-dom";
import { hero, photos } from "../../content";

const Hero = () => (
  <section className="relative overflow-hidden bg-abyss text-white">
    <img
      src={photos.underwater}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover opacity-60"
      fetchpriority="high"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(to bottom, rgba(6,23,38,.55), rgba(6,23,38,.35) 40%, #061726 98%), linear-gradient(to right, rgba(6,23,38,.85), rgba(6,23,38,.2) 75%)",
      }}
    />

    <div className="wrap relative grid min-h-[92svh] items-end gap-12 pb-16 pt-32 md:pb-24 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:pt-36">
      <div>
        <h1 className="max-w-[13ch] text-d-1 font-bold">{hero.title}</h1>
        <p className="mt-6 max-w-[50ch] text-lg text-white/85 md:text-xl">{hero.body}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/sponsor" className="btn-buoy">
            Become a sponsor
          </Link>
          <Link to="/about-us" className="btn-ghost-light">
            Meet the team
          </Link>
        </div>
      </div>

      <figure className="hidden sm:block">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="aspect-[6/5] w-full max-w-[520px] rounded-[3px] object-cover shadow-2xl ring-1 ring-white/15 lg:ml-auto"
        />
        <figcaption className="mt-2 text-sm text-slate lg:text-right">
          Our vehicle in the water at the Peter Street Basin
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
