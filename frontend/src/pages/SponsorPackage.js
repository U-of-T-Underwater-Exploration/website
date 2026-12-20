import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { HiArrowLeft, HiOutlinePrinter } from "react-icons/hi";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import { TierTable } from "./Sponsor";
import { PhaseTrack } from "../components/home/GullLake";
import {
  intro,
  whyUtux,
  gullLake,
  divisions,
  descent,
  sponsorship,
  photos,
} from "../content";
import config from "../config";

// A web version of the sponsorship package. Each <Sheet> mirrors one page of the PDF and
// starts a new page when printed, so "Save as PDF" produces a clean package.
const Sheet = ({ n, title, children }) => (
  <section className="sheet border-t border-navy/15 py-14 first:border-t-0 md:py-16 print:break-before-page print:border-0 print:py-0">
    <header className="mb-10 flex items-baseline gap-4 border-b-2 border-navy pb-3">
      <span className="font-display text-lg font-semibold text-lake">{n}</span>
      <h2 className="text-d-3 text-navy">{title}</h2>
    </header>
    {children}
  </section>
);

const Sub = ({ children }) => <h3 className="text-d-4 text-navy">{children}</h3>;

const SponsorPackage = () => (
  <div className="bg-shallow pb-20 pt-24 md:pt-28 print:bg-white print:p-0">
    <Helmet>
      <title>Sponsorship package — UTUX</title>
    </Helmet>

    {/* Toolbar */}
    <div className="wrap max-w-[1100px] print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 py-4">
        <Link to="/sponsor" className="inline-flex items-center gap-2 font-display text-lg text-navy hover:text-lake">
          <HiArrowLeft aria-hidden="true" /> Sponsor page
        </Link>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => window.print()} className="btn-ghost-dark py-2">
            <HiOutlinePrinter aria-hidden="true" /> Save as PDF
          </button>
          <a href={`mailto:${config.EMAIL}?subject=Sponsoring%20UTUX`} className="btn-buoy py-2">
            Email {config.EMAIL}
          </a>
        </div>
      </div>
    </div>

    <article className="wrap max-w-[1100px] print:max-w-none print:px-0">
      <div className="overflow-hidden rounded-[3px] bg-white shadow-xl print:rounded-none print:shadow-none">
        {/* Cover */}
        <div className="relative overflow-hidden bg-abyss text-white print:min-h-[9.5in]">
          <img src={photos.underwater} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-abyss via-abyss/80 to-abyss/20" aria-hidden="true" />
          <div className="relative grid gap-10 p-8 md:grid-cols-[1.2fr_1fr] md:items-end md:p-14 print:min-h-[9.5in] print:content-end">
            <div>
              <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="UTUX" className="h-16 w-auto md:h-20" />
              <p className="mt-10 font-display text-xl text-slate">University of Toronto Underwater Exploration</p>
              <h1 className="mt-1 text-d-1 font-bold">Sponsorship package</h1>
              <ul className="mt-10 space-y-1.5 text-white/85">
                <li className="flex items-center gap-2"><MdOutlineEmail aria-hidden="true" /> {config.EMAIL}</li>
                <li className="flex items-center gap-2"><FaInstagram aria-hidden="true" /> {config.INSTAGRAM_HANDLE}</li>
                <li className="flex items-center gap-2"><FaLinkedin aria-hidden="true" /> University of Toronto Underwater Exploration</li>
              </ul>
            </div>
            <img
              src={photos.vehicleBasin}
              alt="A UTUX member lowering the team's vehicle into the water"
              className="aspect-[6/5] w-full rounded-[3px] object-cover ring-1 ring-white/20"
            />
          </div>
        </div>

        <div className="px-6 md:px-14 print:px-0">
          {/* 1. About us */}
          <Sheet n="1" title="About us">
            <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
              <div>
                <Sub>Meet our team</Sub>
                <p className="mt-3 text-navy/85">
                  UTUX is an officially recognized University of Toronto design team developing an{" "}
                  <strong className="text-navy">affordable, highly customizable Drone-as-a-Service (DaaS) underwater vehicle</strong>.
                  Our modular unmanned vehicle enables rapid payload swapping to{" "}
                  <strong className="text-navy">adapt to diverse use cases</strong> and executes multi-objective missions in one deployment.
                </p>
              </div>
              <figure>
                <img src={photos.teamGroup} alt={intro.imageAlt} className="aspect-[15/7] w-full rounded-[3px] object-cover" />
                <figcaption className="mt-2 text-sm text-navy/60">The UTUX team</figcaption>
              </figure>
            </div>

            <div className="mt-10 grid gap-6 rounded-[3px] bg-mist p-6 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-10 md:p-8 print:border print:border-navy/20">
              <div>
                <Sub>Why partner with us?</Sub>
                <p className="mt-2 max-w-measure text-navy/85">
                  While commercial AUVs charge $80k+ for single-purpose tasks, UTUX delivers a{" "}
                  <strong className="text-navy">low-cost, reusable, multi-tasking</strong> alternative. {whyUtux.body}
                </p>
              </div>
              <p className="font-display text-d-3 font-bold text-navy/45">
                $80k+<span className="block text-sm font-medium">commercial AUV</span>
              </p>
              <p className="font-display text-d-3 font-bold text-navy">
                Low-cost<span className="block text-sm font-medium text-navy/70">UTUX, multi-mission</span>
              </p>
            </div>

            <div className="mt-12">
              <Sub>The technical divisions</Sub>
              <ul className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-2">
                {divisions.map((d) => (
                  <li key={d.key} className="border-t border-navy/20 pt-4">
                    <p className="font-display text-lg font-semibold text-navy">{d.name}</p>
                    <p className="mt-1 text-[15px] text-navy/80">{d.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Sheet>

          {/* 2. Current project */}
          <Sheet n="2" title="Current project and goals">
            <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
              <div className="space-y-8">
                <div>
                  <Sub>Project context</Sub>
                  <div className="mt-3 space-y-3 text-navy/85">
                    {gullLake.context.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <Sub>Deliverable</Sub>
                  <p className="mt-3 text-navy/85">
                    In partnership, UTUX designs and deploys an underwater unmanned vehicle to conduct
                    multi-depth data and sample collection. Our ground station ingests live telemetry,
                    including dissolved oxygen, water flow and temperature across depths, and visualizes
                    these parameters in a real-time map.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <figure>
                  <img src={photos.gullBoat} alt="A pontoon boat on Gull Lake" className="aspect-[12/5] w-full rounded-[3px] object-cover" />
                  <figcaption className="mt-1.5 text-sm text-navy/60">Gull Lake camp</figcaption>
                </figure>
                <figure>
                  <img src={photos.vehicleBasin} alt="The UTUX vehicle being deployed" className="aspect-[16/10] w-full rounded-[3px] object-cover" />
                  <figcaption className="mt-1.5 text-sm text-navy/60">Project showcase</figcaption>
                </figure>
              </div>
            </div>
            <div className="mt-12">
              <PhaseTrack phases={gullLake.phases} current={gullLake.currentPhase} />
            </div>
          </Sheet>

          {/* 3. Sponsorship */}
          <Sheet n="3" title="Sponsorship package">
            <Sub>Overview</Sub>
            <p className="mt-3 max-w-measure text-navy/85">
              UTUX is seeking both financial support and resource contributions. We offer three levels of
              sponsorship: Bronze, Silver and Gold, each with its own perks. Funds are used to purchase the
              software and materials to upgrade and manufacture UTUX projects.
            </p>
            <div className="mt-10">
              <TierTable />
            </div>
            <div className="mt-10 rounded-[3px] border-l-4 border-buoy bg-[#FDF3DC] p-6 md:p-8">
              <Sub>{sponsorship.partners.title}</Sub>
              <p className="mt-2 max-w-measure text-navy/85">{sponsorship.partners.body}</p>
            </div>
          </Sheet>

          {/* 4. Future projects */}
          <Sheet n="4" title="Future projects">
            <p className="max-w-measure text-navy/85">{descent.body}</p>
            <ol className="mt-8 space-y-6">
              {descent.stops.map((s) => (
                <li key={s.name} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-white">
                    {s.depth}
                  </span>
                  <div className="border-b border-navy/15 pb-6">
                    <p className="font-display text-d-4 font-semibold text-navy">{s.name}</p>
                    <p className="mt-1 text-navy/80">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 font-display text-d-4 font-semibold text-navy">
              With a growing team of over 200 enthusiastic engineers, UTUX is shaping the future of
              underwater exploration.
            </p>
            <div className="mt-10 rounded-[3px] bg-navy p-6 text-white md:p-8">
              <p className="font-display text-d-4">Ready to partner with us?</p>
              <p className="mt-2 text-white/80">
                Email <a className="link-under text-buoy" href={`mailto:${config.EMAIL}`}>{config.EMAIL}</a> and we'll
                follow up with next steps.
              </p>
            </div>
          </Sheet>
        </div>
      </div>
    </article>
  </div>
);

export default SponsorPackage;
