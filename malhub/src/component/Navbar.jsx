
import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navStyle = ({ isActive }) =>
    `text-[15px] font-medium transition-colors ${
      isActive
        ? "text-[#41469B]"
        : "text-[#333333] hover:text-[#41469B]"
    }`;

  return (
    <header className="fixed top-0 left-0 z-[1000] w-full bg-white shadow-sm">
      <nav className="mx-auto flex max-w-[1250px] items-center justify-between px-8 py-5">

        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img
            src="/img2/malhub.webp"
            alt="MALhub Logo"
            className="h-[50px] w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-10 md:flex">
          <NavLink to="/" end className={navStyle}>
            Home
          </NavLink>

          <NavLink to="/about" className={navStyle}>
            About
          </NavLink>

          <NavLink to="/news-events" className={navStyle}>
            News and Event
          </NavLink>

          <NavLink to="/services" className={navStyle}>
            Services
          </NavLink>

          {/* CONTACT BUTTON */}
          <Link
            to="/contact"
            className="rounded-md bg-[#41469B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#303568]"
          >
            CONTACT US
          </Link>
        </div>

        {/* MOBILE NAVIGATION */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none text-2xl text-[#303568]">
            ☰
          </summary>

          <div className="absolute right-0 top-10 z-50 flex w-52 flex-col gap-4 rounded-lg border bg-white p-5 shadow-lg">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/news-events">News and Event</Link>
            <Link to="/services">Services</Link>

            <Link
              to="/contact"
              className="rounded-md bg-[#41469B] px-4 py-3 text-center font-semibold text-white"
            >
              CONTACT US
            </Link>
          </div>
        </details>

      </nav>
    </header>
  );
};

export default Navbar;
