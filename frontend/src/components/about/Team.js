import React from "react";
import { FaLinkedin } from "react-icons/fa";
import Placeholder from "../Placeholder";
import { team } from "../../content";

// Whole card links to the person's LinkedIn
const Person = ({ name, role, photo, linkedin }) => {
  const body = (
    <>
      <div className="relative overflow-hidden rounded-[3px] bg-shallow">
        {photo ? (
          <img
            src={photo}
            alt={`${name}, ${role}`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <Placeholder label="headshot" tone="light" className="aspect-[4/5] w-full" />
        )}
      </div>
      <p className="mt-4 flex items-center gap-2 font-display text-d-4 font-semibold text-navy group-hover:text-lake">
        {name}
        {linkedin && <FaLinkedin aria-hidden="true" size={16} className="text-lake" />}
      </p>
      <p className="text-[15px] text-navy/70">{role}</p>
    </>
  );

  return (
    <li>
      {linkedin ? (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name}, ${role}, on LinkedIn`}
          className="group block"
        >
          {body}
        </a>
      ) : (
        <div className="group">{body}</div>
      )}
    </li>
  );
};

const Team = () => (
  <section className="bg-white py-20 md:py-28">
    <div className="wrap">
      <h2 className="text-d-2 text-navy">Meet the leads</h2>
      <p className="mt-4 max-w-measure text-navy/80">
        The students who run UTUX and its divisions. Select anyone to view their LinkedIn.
      </p>

      {team.map((g) => (
        <div key={g.group} className="mt-14 border-t-2 border-navy pt-5">
          <h3 className="text-d-4 text-navy">{g.group}</h3>
          <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {g.people.map((p) => (
              <Person key={p.name} {...p} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Team;
