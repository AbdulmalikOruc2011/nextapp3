"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import Container from "./Container";
import { usePlannerStore } from "./PlannerStoreProvider";
import { useTheme } from "./ThemeProvider";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { favorites } = usePlannerStore();

  return (
    <header className={styles.header}>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-white">
            TG
          </span>
          <span className="text-lg font-extrabold tracking-tight">TravelGo</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-inherit"
                }`}
              >
                {item.label}
                {item.href === "/favorites" && favorites.length > 0 ? (
                  <span className="ml-1.5 rounded-full bg-secondary px-1.5 py-0.5 text-[11px] font-bold text-slate-950">
                    {favorites.length}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {theme === "light" ? "Dark" : "Light"}
          </Button>
          <Link href="/destinations">
            <Button variant="primary" size="sm">
              Plan Trip
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </Container>

      {open ? (
        <div className={`${styles.drawer} md:hidden`}>
          <Container className="flex flex-col gap-2 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </Button>
              <Link href="/destinations" onClick={() => setOpen(false)} className="flex-1">
                <Button variant="primary" size="sm" className="w-full">
                  Plan Trip
                </Button>
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}