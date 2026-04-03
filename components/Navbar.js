"use client";
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#education" },
    { name: "Projects", href: "#project" },
    { name: "Contact", href: "#contact" },
  ];

  const linkStyle =
    "relative inline-block hover:text-[#ffcc15] transition-colors duration-300 after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#ffcc15] after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full";

  return (
    <>
      <div className="bg-[#141c27] z-50">
        {/* NAVBAR */}
        <nav className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-28 py-5 text-white">
          {/* Logo */}
          <h1 className="text-[22px] sm:text-[25px] font-extrabold">
            WEB<span className="text-[#ffcc15]">DEV</span>
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 uppercase font-semibold text-[16px]">
            {navLinks.map((link, i) => (
              <Link key={i} href={link.href} className={linkStyle}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden text-3xl cursor-pointer">
            {open ? (
              <HiX onClick={() => setOpen(false)} />
            ) : (
              <HiMenu onClick={() => setOpen(true)} />
            )}
          </div>
        </nav>

        {/* MOBILE MENU (FULL WIDTH ✅) */}
        <div
          className={`md:hidden bg-[#141c27] text-white transition-all duration-300 overflow-hidden ${
            open ? "max-h-[400px] py-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col items-center gap-6 uppercase font-semibold">
            {navLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                onClick={() => setOpen(false)}
                className="hover:text-[#ffcc15] transition"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
