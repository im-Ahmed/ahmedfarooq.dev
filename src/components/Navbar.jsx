import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";

const NAV_ITEMS = [
  { to: "hero", label: "Home" },
  { to: "about", label: "About" },
  { to: "skills", label: "Capabilities" },
  { to: "experience", label: "Experience" },
  { to: "work", label: "Work" },
  { to: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 sm:px-8 py-6  navbar text-on-primary">
      <Link
        to="hero"
        smooth
        duration={500}
        className="cursor-pointer text-[15px] font-extrabold uppercase tracking-[2px]"
      >
        Ahmed Farooq
      </Link>

      {/* desktop nav */}
      <ul className="hidden md:flex items-center gap-10">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              smooth
              duration={500}
              className="cursor-pointer text-[13px] font-bold uppercase tracking-[1.17px] text-on-primary/80 hover:text-on-primary transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* mobile trigger */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="md:hidden text-2xl z-50"
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-night flex flex-col items-center justify-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              onClick={() => setOpen(false)}
              to={item.to}
              smooth
              duration={500}
              className="cursor-pointer text-2xl font-extrabold uppercase tracking-[1.6px]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
