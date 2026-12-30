import React, { useContext, useEffect } from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiPlay } from "react-icons/hi";
import GeneralContext from "../../context/GeneralContext";
import config from "../../config";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const InstagramGrid = () => {
  const { instagram, fetchInstagram } = useContext(GeneralContext);
  useEffect(() => {
    fetchInstagram();
    // eslint-disable-next-line
  }, []);

  const posts = instagram.data.slice(0, 6);

  if (instagram.status === "error" || (instagram.status === "ready" && !posts.length)) {
    return (
      <a
        href={config.INSTAGRAM_URL}
        {...ext}
        className="hatch flex aspect-[2/1] flex-col items-center justify-center gap-3 rounded-[3px] border border-white/15 text-center text-white transition-colors hover:border-buoy"
      >
        <FaInstagram size={36} aria-hidden="true" />
        <span className="font-display text-d-4">{config.INSTAGRAM_HANDLE}</span>
        <span className="text-sm text-slate">Build updates, pool tests and recruitment news</span>
      </a>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {(posts.length ? posts : Array.from({ length: 6 })).map((p, i) =>
        p ? (
          <li key={p.id || i}>
            <a href={p.url} {...ext} className="group relative block aspect-square overflow-hidden rounded-[3px] bg-deep">
              <img
                src={p.image}
                alt={p.caption ? p.caption.slice(0, 120) : "Instagram post from UTUX"}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {p.isVideo && (
                <HiPlay className="absolute right-2 top-2 text-white drop-shadow" size={22} aria-hidden="true" />
              )}
            </a>
          </li>
        ) : (
          <li key={i} className="aspect-square animate-pulse rounded-[3px] bg-white/5" />
        )
      )}
    </ul>
  );
};

const LinkedInList = () => {
  const { linkedInPosts, company, fetchLinkedInPosts, fetchCompany } = useContext(GeneralContext);
  useEffect(() => {
    fetchCompany();
    fetchLinkedInPosts();
    // eslint-disable-next-line
  }, []);

  const posts = linkedInPosts.data.slice(0, 3);
  const companyName = company.data?.name;

  if (linkedInPosts.status === "error" || (linkedInPosts.status === "ready" && !posts.length)) {
    return (
      <div className="border-t border-white/15 pt-5">
        <p className="text-white/80">
          Project updates, sponsor shout-outs and team news are posted on our LinkedIn page.
        </p>
        <a href={config.LINKEDIN_URL} {...ext} className="btn-ghost-light mt-5">
          <FaLinkedin aria-hidden="true" /> Follow UTUX on LinkedIn
        </a>
      </div>
    );
  }

  if (!posts.length) {
    return (
      <ul aria-busy="true" className="space-y-6">
        {[0, 1, 2].map((i) => (
          <li key={i} className="space-y-2 border-t border-white/15 pt-5">
            <div className="h-3 w-1/3 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-full animate-pulse rounded bg-white/10" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-white/10" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.permalink} className="border-t border-white/15 py-5">
          <p className="text-sm text-slate">
            {post.post_date}
            {companyName && post.name !== companyName && <> · Reposted from {post.name}</>}
          </p>
          <p className="mt-2 line-clamp-4 text-[15px] text-white/85">{post.content}</p>
          <a href={post.permalink} {...ext} className="link-under mt-3 inline-block text-sm text-buoy">
            Read on LinkedIn
          </a>
        </li>
      ))}
    </ul>
  );
};

const SocialFeed = () => (
  <section className="bg-abyss py-20 text-white md:py-28">
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-d-2">Latest from the team</h2>
        <div className="flex gap-3">
          <a href={config.INSTAGRAM_URL} {...ext} className="btn-ghost-light px-4 py-2 text-base" aria-label="UTUX on Instagram">
            <FaInstagram aria-hidden="true" /> Instagram
          </a>
          <a href={config.LINKEDIN_URL} {...ext} className="btn-ghost-light px-4 py-2 text-base" aria-label="UTUX on LinkedIn">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-d-4">
            <FaInstagram aria-hidden="true" /> On Instagram
          </h3>
          <InstagramGrid />
        </div>
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-d-4">
            <FaLinkedin aria-hidden="true" /> On LinkedIn
          </h3>
          <LinkedInList />
        </div>
      </div>
    </div>
  </section>
);

export default SocialFeed;
