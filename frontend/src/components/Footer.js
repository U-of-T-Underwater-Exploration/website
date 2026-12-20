import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import config from "../config";

const Footer = () => (
  <footer className="border-t border-white/10 bg-abyss text-slate">
    <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="UTUX" className="h-14 w-auto" />
        <p className="mt-5 max-w-sm text-[15px]">
          University of Toronto Underwater Exploration. A student design team building unmanned
          underwater vehicles for research.
        </p>
      </div>

      <nav aria-label="Footer">
        <h2 className="font-display text-lg text-white">Explore</h2>
        <ul className="mt-2 space-y-0 text-[15px] md:mt-3 md:space-y-1.5">
          <li><Link className="inline-flex min-h-[44px] items-center hover:text-white md:min-h-0" to="/about-us">About the team</Link></li>
          <li><Link className="inline-flex min-h-[44px] items-center hover:text-white md:min-h-0" to="/sponsor">Sponsor UTUX</Link></li>
          <li><Link className="inline-flex min-h-[44px] items-center hover:text-white md:min-h-0" to="/newsletter">Newsletter</Link></li>
          <li><Link className="inline-flex min-h-[44px] items-center hover:text-white md:min-h-0" to="/contact">Contact us</Link></li>
        </ul>
      </nav>

      <div>
        <h2 className="font-display text-lg text-white">Follow along</h2>
        <ul className="mt-2 space-y-0 text-[15px] md:mt-3 md:space-y-1.5">
          <li>
            <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-white md:min-h-0" href={config.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <FaInstagram aria-hidden="true" /> Instagram
            </a>
          </li>
          <li>
            <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-white md:min-h-0" href={config.LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-white md:min-h-0" href={`mailto:${config.EMAIL}`}>
              <MdOutlineEmail aria-hidden="true" /> {config.EMAIL}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="wrap border-t border-white/10 py-5 text-sm text-slate/70">
      © {new Date().getFullYear()} UTUX — University of Toronto Underwater Exploration
    </div>
  </footer>
);

export default Footer;
