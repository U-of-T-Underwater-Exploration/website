import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { HiCheck, HiMinus, HiOutlineDocumentText } from "react-icons/hi";

import { sponsorship } from "../content";
import { Logo, useSponsors } from "../components/SponsorLogos";
import config from "../config";

const Mark = ({ on }) =>
  on ? (
    <HiCheck className="mx-auto text-navy" size={22} aria-label="Included" />
  ) : (
    <HiMinus className="mx-auto text-navy/25" size={18} aria-label="Not included" />
  );

export const TierTable = () => {
  const { tiers, perks } = sponsorship;
  return (
    <>
      {/* Desktop / tablet: comparison table */}
      <table className="hidden w-full border-collapse text-left md:table">
        <caption className="sr-only">Sponsorship tiers and what each includes</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[40%]" />
            {tiers.map((t) => (
              <th key={t.name} scope="col" className="px-3 pb-4 text-center align-bottom">
                <span className="block h-2 rounded-full" style={{ background: t.color }} />
                <span className="mt-3 block font-display text-d-4 font-semibold text-navy">{t.name}</span>
                <span className="block font-display text-d-3 font-bold text-navy">{t.amount}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {perks.map(([perk, ...cells]) => (
            <tr key={perk} className="border-t border-navy/15">
              <th scope="row" className="py-3.5 pr-4 font-body font-normal text-navy">
                {perk}
              </th>
              {cells.map((on, i) => (
                <td key={i} className="py-3.5 text-center">
                  <Mark on={on} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: one block per tier */}
      <ul className="space-y-8 md:hidden">
        {tiers.map((t, ti) => (
          <li key={t.name} className="border-t-4 pt-4" style={{ borderColor: t.color }}>
            <p className="font-display text-d-4 font-semibold text-navy">
              {t.name} <span className="ml-2 font-bold">{t.amount}</span>
            </p>
            <ul className="mt-3 space-y-1.5">
              {perks
                .filter((row) => row[ti + 1])
                .map(([perk]) => (
                  <li key={perk} className="flex gap-2 text-navy">
                    <HiCheck className="mt-1 shrink-0" aria-hidden="true" /> {perk}
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
};

const RANK_ORDER = ["Gold", "Silver", "Bronze", "Sponsor", "Partner"];
const RANK_LABEL = { Partner: "University partner", Sponsor: "Our sponsors" };

const CurrentSponsors = () => {
  const sponsors = useSponsors();
  const groups = RANK_ORDER.map((rank) => ({
    rank,
    list: sponsors.data.filter((s) => s.rank === rank),
  })).filter((g) => g.list.length);

  return (
    <section className="bg-navy py-20 text-white md:py-28">
      <div className="wrap">
        <h2 className="text-d-2">Thank you to our sponsors</h2>
        <p className="mt-4 max-w-measure text-white/80">
          Their support helps us navigate our underwater exploration journey.
        </p>
        <div className="mt-12 space-y-10">
          {groups.map((g) => (
            <div key={g.rank} className="grid gap-4 border-t border-white/20 pt-5 md:grid-cols-[10rem_1fr]">
              <h3 className="text-d-4">{RANK_LABEL[g.rank] || `${g.rank} sponsors`}</h3>
              <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
                {g.list.map((s) => (
                  <li key={s.name}>
                    <Logo sponsor={s} size={g.rank === "Gold" ? "lg" : "md"} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Sponsor = () => (
  <>
    <Helmet>
      <title>Sponsor — UTUX</title>
    </Helmet>

    <section className="bg-abyss pb-16 pt-32 text-white md:pb-20 md:pt-40">
      <div className="wrap">
        <h1 className="max-w-[12ch] text-d-1 font-bold">{sponsorship.title}</h1>
        <p className="mt-8 max-w-measure text-lg text-white/80">{sponsorship.body}</p>
        <p className="mt-4 max-w-measure text-lg text-white/80">
          Interested in sponsoring? Email us at{" "}
          <a href={`mailto:${config.EMAIL}?subject=Sponsoring%20UTUX`} className="link-under text-buoy">{config.EMAIL}</a>{" "}
          and we'll get back to you.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={`mailto:${config.EMAIL}?subject=Sponsoring%20UTUX`} className="btn-buoy">
            Email {config.EMAIL}
          </a>
          <Link to="/newsletter" className="btn-ghost-light">
            <HiOutlineDocumentText aria-hidden="true" /> Read our latest newsletter
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-d-2 text-navy">Sponsorship tiers</h2>
        <p className="mt-4 max-w-measure text-navy/80">
          Contributions in CAD. Each tier includes everything in the tiers before it, plus more.
        </p>
        <div className="mt-12">
          <TierTable />
        </div>

        <div className="mt-16 grid gap-6 rounded-[3px] border-l-4 border-buoy bg-white p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h3 className="text-d-3 text-navy">{sponsorship.partners.title}</h3>
            <p className="mt-3 max-w-measure text-navy/80">{sponsorship.partners.body}</p>
          </div>
          <Link to="/contact" className="btn-ghost-dark">
            Talk to the team
          </Link>
        </div>
      </div>
    </section>

    <CurrentSponsors />
  </>
);

export default Sponsor;
