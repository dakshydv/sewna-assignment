"use client";
import { useState } from "react";

type MenuItem = { label: string; href: string };

export default function Header({ menuItems = [] }: { menuItems?: MenuItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="top-0 left-0 w-full z-50 bg-transparent">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        <a
          className="shrink-0 active"
          href="/explore"
          data-discover="true"
          aria-current="page"
        >
          <div
            className="logo-font text-base sm:text-lg md:text-xl lg:text-2xl transition-transform duration-300 cursor-pointer"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              letterSpacing: "-0.02em",
              textShadow: "rgba(0, 0, 0, 0.1) 0px 1px 2px",
              display: "flex",
              alignItems: "baseline",
              color: "rgb(0, 182, 127)",
            }}
          >
            <span style={{ fontFamily: "Pacifico, cursive", fontWeight: 100 }}>
              se
            </span>
            <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 650, fontSize: "clamp(1rem, 3vw, 1.7rem)", letterSpacing: "-0.2em" }}>
              W
              <i style={{ fontSize: "clamp(1rem, 3vw, 1.7rem)", fontFamily: "Poppins, sans-serif", fontStyle: "italic", letterSpacing: "0em" }}>
                N
              </i>
            </span>
            <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 450, letterSpacing: "-0.02em", fontSize: "clamp(1.3rem, 3.5vw, 2.2rem)" }}>
              a.
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center space-x-6">
          {menuItems.map((m) => (
            <a
              key={m.label}
              href={m.href}
              className="text-sm text-gray-300 hover:text-white"
            >
              {m.label}
            </a>
          ))}
        </nav>

        {/* Mobile */}
        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-black/10 bg-white/70 backdrop-blur-sm hover:bg-white/90 transition"
          >
            <div className="relative w-5 h-5">
              <span
                className={`absolute left-0 top-1 h-0.5 w-full bg-black transition-transform ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }`}
              ></span>
              <span
                className={`absolute left-0 top-2.5 h-0.5 w-full bg-black transition-opacity ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`absolute left-0 top-4 h-0.5 w-full bg-black transition-transform ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden absolute right-6 top-full mt-2 w-48">
            <div className="rounded-lg border border-black/10 bg-white/95 backdrop-blur-md shadow-lg overflow-hidden">
              <ul className="py-1">
                {menuItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-gray-900/80 hover:text-black hover:bg-black/5 text-sm"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#about"
                    className="block px-3 py-2 text-gray-900/80 hover:text-black hover:bg-black/5 text-sm"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block px-3 py-2 text-gray-900/80 hover:text-black hover:bg-black/5 text-sm"
                  >
                    Login
                  </a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
