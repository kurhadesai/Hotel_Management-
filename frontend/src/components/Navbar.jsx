import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/rooms", label: "Rooms" },
  { to: "/blog", label: "Blog & Events" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ivory/95 backdrop-blur shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold text-forest-800">Sona</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold-600">Hotel</span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative text-sm tracking-wide uppercase font-medium pb-1 border-b-2 transition-colors ${
                  isActive
                    ? "text-forest-800 border-gold-500"
                    : "text-forest-600 border-transparent hover:text-forest-800 hover:border-gold-300"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/rooms" className="hidden md:inline-flex btn-primary">
          Book a Room
        </NavLink>

        <button
          className="md:hidden text-forest-800"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ivory border-t border-forest-100 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm tracking-wide uppercase font-medium ${isActive ? "text-gold-600" : "text-forest-700"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/rooms" onClick={() => setOpen(false)} className="btn-primary justify-center">
            Book a Room
          </NavLink>
        </div>
      )}
    </header>
  );
}
