
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
            scrolled
              ? "glass border-glow mx-4 md:mx-auto"
              : "bg-white/80 backdrop-blur-sm"
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-2 text-left"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-plum-500 to-gold-500 font-display text-sm font-bold text-ink-900">
              RA
            </span>

            <span className="hidden font-display text-lg font-semibold tracking-wide text-gradient sm:block">
              {profile.shortName}
            </span>
          </button>

          {/* Navigasi Desktop */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active === l.id
                    ? "font-semibold text-plum-600"
                    : "text-[#51485f] hover:text-plum-600"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-purple-100"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </button>
            ))}
          </nav>

          {/* Tombol Kontak */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go("contact");
            }}
            className="shine hidden rounded-full bg-gradient-to-r from-plum-500 to-gold-500 px-5 py-2 text-sm font-semibold text-ink-900 transition-transform hover:scale-105 md:block"
          >
            Hubungi Saya
          </a>

          {/* Tombol Menu Mobile */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-purple-100 bg-white text-[#292238] shadow-sm md:hidden"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Menu Mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-lg md:hidden"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-8 top-8 grid h-10 w-10 place-items-center rounded-full border border-purple-100 bg-white text-[#292238]"
              aria-label="Tutup menu"
            >
              <X size={20} />
            </button>

            <nav className="flex h-full flex-col items-center justify-center gap-4">
              {navLinks.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => go(l.id)}
                  className={`font-display text-3xl transition-colors ${
                    active === l.id
                      ? "text-plum-600"
                      : "text-[#51485f] hover:text-plum-600"
                  }`}
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
