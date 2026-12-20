import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import config from "../config";

import Hero from "../components/home/Hero";
import Intro from "../components/home/Intro";
import GullLake from "../components/home/GullLake";
import Divisions from "../components/Divisions";
import Descent from "../components/home/Descent";
import SocialFeed from "../components/home/SocialFeed";
import Events from "../components/home/Events";
import NewsletterTeaser from "../components/home/NewsletterTeaser";
import SponsorLogos from "../components/SponsorLogos";

const Home = () => (
  <>
    <Helmet>
      <title>UTUX — University of Toronto Underwater Exploration</title>
    </Helmet>
    <Hero />
    <Intro />
    <GullLake />
    <Divisions />
    <Events />
    <NewsletterTeaser />
    <Descent />
    <SocialFeed />

    <section className="border-t border-white/10 bg-abyss py-16 text-white md:py-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className="text-d-3">Supported by</h2>
          <div className="mt-8">
            <SponsorLogos />
          </div>
        </div>
        <div className="lg:text-right">
          <p className="max-w-[34ch] text-white/75 lg:ml-auto">
            Sponsors fund the materials and software that get our vehicles in the water.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 lg:justify-end">
            <a href={`mailto:${config.EMAIL}?subject=Sponsoring%20UTUX`} className="btn-buoy">
              Email us about sponsoring
            </a>
            <Link to="/sponsor" className="btn-ghost-light">
              Sponsorship tiers
            </Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Home;
