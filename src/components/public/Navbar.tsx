"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#memories", label: "Memories" },
  { href: "#timeline", label: "Timeline" },
  { href: "#gallery", label: "Gallery" },
  { href: "#notes", label: "Notes" },
  { href: "#letter", label: "Letter" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-ivory/80 backdrop-blur-sm border-b border-brown/10">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#welcome" className="font-serif text-xl text-charcoal">
          Somewhere in my memories
        </a>
        <ul className="hidden md:flex gap-8 text-sm text-charcoal/80">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-charcoal transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="md:hidden text-charcoal"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>
      {open && (
        <ul className="md:hidden px-6 pb-4 space-y-3 text-sm bg-ivory/95">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-charcoal/80"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
