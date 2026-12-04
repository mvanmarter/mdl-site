"use client";

import { useState } from "react";
import { Brand } from "./logo";
import { navLinks } from "@/lib/vector-content";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <nav aria-label="Main" className="wrap nav">
        <Brand />
        <div className="navlinks">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="navcta">
            Contact
          </a>
        </div>
        <button
          type="button"
          className="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#141414" strokeWidth="1.6">
            {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
          </svg>
        </button>
      </nav>
      <div id="mobile-menu" className={`wrap mobilemenu${open ? " open" : ""}`}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn" onClick={close}>
          Contact
        </a>
      </div>
    </header>
  );
}
