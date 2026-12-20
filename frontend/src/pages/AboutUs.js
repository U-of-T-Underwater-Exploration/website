import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa";

import Team from "../components/about/Team";
import Divisions from "../components/Divisions";
import { PhaseTrack } from "../components/home/GullLake";
import { about, gullLake } from "../content";
import config from "../config";

const AboutUs = () => (
  <>
    <Helmet>
      <title>About — UTUX</title>
    </Helmet>

    <section className="bg-abyss pb-20 pt-32 text-white md:pb-28 md:pt-40">
      <div className="wrap grid items-end gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h1 className="text-d-1 font-bold">{about.title}</h1>
          <div className="mt-8 max-w-measure space-y-4 text-lg text-white/80">
            {about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <figure>
          <img
            src={about.teamPhoto}
            alt={about.teamPhotoAlt}
            className="aspect-[15/7] w-full rounded-[3px] object-cover"
          />
          <figcaption className="mt-2 text-sm text-slate lg:text-right">The UTUX team</figcaption>
        </figure>
      </div>
    </section>

    <Team />

    <Divisions
      detailed
      title="How the team is organized"
      intro="Every member joins one of four technical divisions. Together they take the vehicle from CAD to field deployment."
    />

    <section className="bg-shallow py-20 md:py-24">
      <div className="wrap">
        <h2 className="text-d-3 text-navy">Where the Gull Lake vehicle is now</h2>
        <div className="mt-10">
          <PhaseTrack phases={gullLake.phases} current={gullLake.currentPhase} />
        </div>
      </div>
    </section>

    <section className="bg-deep py-20 text-white md:py-24">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="text-d-2">{about.join.title}</h2>
          <p className="mt-4 max-w-measure text-white/80">{about.join.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={config.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-buoy">
            <FaInstagram aria-hidden="true" /> Follow for recruitment dates
          </a>
          <Link to="/contact" className="btn-ghost-light">
            Send us a message
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default AboutUs;
