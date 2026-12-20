"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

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
    <header className="fixed top-0 inset-x-0 z-40 bg-ivory/90 border-b border-brown-soft/40">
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
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="md:hidden text-charcoal p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="md:hidden px-6 pb-4 space-y-3 text-sm border-t border-brown-soft/40 bg-ivory">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-charcoal/80 py-1.5 hover:text-charcoal"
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
