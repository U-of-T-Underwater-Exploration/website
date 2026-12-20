import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about-us", label: "About" },
  { to: "/sponsor", label: "Sponsor" },
  { to: "/newsletter", label: "Newsletter" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Pages that open on a light background need a solid bar from the start
  const forceSolid = pathname.startsWith("/newsletter");
  const bg = solid || open || forceSolid ? "bg-abyss/95 backdrop-blur border-b border-white/10" : "bg-transparent";

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${bg}`}>
      <div className="wrap flex h-16 items-center justify-between md:h-20">
        <Link to="/" aria-label="UTUX home" className="shrink-0">
          <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="UTUX" className="h-9 w-auto md:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 font-display text-lg font-medium tracking-wide text-white">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `border-b-2 pb-1 transition-colors ${
                      isActive ? "border-buoy" : "border-transparent text-white/80 hover:text-white"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <HiX size={28} /> : <HiOutlineMenuAlt4 size={28} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="wrap pb-6 md:hidden">
          <ul className="flex flex-col font-display text-2xl font-medium text-white">
            {links.map((l) => (
              <li key={l.to} className="border-t border-white/10">
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) => `block py-3 ${isActive ? "text-buoy" : ""}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
