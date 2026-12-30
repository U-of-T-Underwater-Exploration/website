import React from "react";
import { Link } from "react-router-dom";
import { newsletters } from "../../content";

const NewsletterTeaser = () => {
  const latest = newsletters[0];
  if (!latest) return null;
  return (
    <section className="bg-deep py-16 text-white md:py-20">
      <div className="wrap grid items-center gap-10 sm:grid-cols-[minmax(0,180px)_1fr] md:grid-cols-[minmax(0,220px)_1fr] md:gap-14">
        {latest.cover && (
          <Link to="/newsletter" className="block w-40 sm:w-full" aria-hidden="true" tabIndex={-1}>
            <img src={latest.cover} alt="" loading="lazy" className="w-full rounded-[3px] shadow-2xl ring-1 ring-white/15" />
          </Link>
        )}
        <div>
          <h2 className="text-d-2">Read our {latest.title} newsletter</h2>
          {latest.summary && <p className="mt-4 max-w-measure text-white/80">{latest.summary}</p>}
          <Link to="/newsletter" className="btn-buoy mt-7">
            Read the newsletter
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsletterTeaser;
