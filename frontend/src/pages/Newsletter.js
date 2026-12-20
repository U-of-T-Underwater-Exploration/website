import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { HiOutlineDownload, HiOutlineExternalLink, HiOutlineZoomIn, HiOutlineZoomOut } from "react-icons/hi";

import PdfPages from "../components/PdfPages";
import { newsletters } from "../content";

const fileUrl = (issue) => `${process.env.PUBLIC_URL}${issue.file}`;

const Newsletter = () => {
  const { id } = useParams();
  const issue = newsletters.find((n) => n.id === id) || newsletters[0];
  const others = newsletters.filter((n) => n.id !== issue.id);
  const isLatest = issue.id === newsletters[0].id;
  const [zoom, setZoom] = useState(false);

  return (
    <>
      <Helmet>
        <title>{`Newsletter, ${issue.title} — UTUX`}</title>
      </Helmet>

      <section className="bg-abyss pb-14 pt-32 text-white md:pb-16 md:pt-40">
        <div className="wrap grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h1 className="text-d-1 font-bold">Newsletter</h1>
            <p className="mt-6 font-display text-d-3 text-slate">
              {issue.title}
              {isLatest && <span className="ml-3 align-middle text-base font-semibold text-buoy">Latest issue</span>}
            </p>
            {issue.summary && <p className="mt-3 max-w-measure text-lg text-white/80">{issue.summary}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={fileUrl(issue)} download className="btn-buoy">
              <HiOutlineDownload aria-hidden="true" /> Download PDF
            </a>
            <a href={fileUrl(issue)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <HiOutlineExternalLink aria-hidden="true" /> Open full screen
            </a>
          </div>
        </div>
      </section>

      <section className="bg-shallow py-12 md:py-16">
        <div className="wrap">
          <div className="mx-auto max-w-[820px]">
            {/* On phones an A4 page is small; zoom doubles the page width and scrolls sideways */}
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-sm text-navy/70">{zoom ? "Scroll sideways to read across." : "Pinch or zoom in to read the small print."}</p>
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                aria-pressed={zoom}
                className="btn-ghost-dark min-h-[44px] shrink-0 px-4 py-2 text-base"
              >
                {zoom ? <HiOutlineZoomOut aria-hidden="true" /> : <HiOutlineZoomIn aria-hidden="true" />}
                {zoom ? "Fit to screen" : "Zoom in"}
              </button>
            </div>
            <div className={zoom ? "-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" : ""}>
              <div style={{ width: zoom ? "200%" : "100%" }}>
                <PdfPages key={issue.id} url={fileUrl(issue)} fallbackHref={fileUrl(issue)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-mist py-16 md:py-20">
          <div className="wrap">
            <h2 className="text-d-3 text-navy">Other issues</h2>
            <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {others.map((n) => (
                <li key={n.id}>
                  <Link to={`/newsletter/${n.id}`} className="group block">
                    {n.cover ? (
                      <img src={n.cover} alt="" className="aspect-[1/1.414] w-full rounded-[3px] object-cover shadow-md" />
                    ) : (
                      <div className="flex aspect-[1/1.414] w-full items-center justify-center rounded-[3px] bg-navy font-display text-d-4 text-white">
                        {n.title}
                      </div>
                    )}
                    <p className="mt-3 font-display text-d-4 font-semibold text-navy group-hover:text-lake">{n.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
};

export default Newsletter;
