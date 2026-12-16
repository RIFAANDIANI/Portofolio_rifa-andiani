
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Mail, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";

function RotatingRole() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setI((v) => (v + 1) % profile.roles.length),
      2600
    );
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-block h-[1.3em] overflow-hidden align-bottom">
      <motion.span
        key={i}
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        exit={{ y: "-100%", opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-gold-gradient inline-block font-semibold"
      >
        {profile.roles[i]}
      </motion.span>
    </span>
  );
}

function PhotoCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(srx, [-0.5, 0.5], ["9deg", "-9deg"]);
  const rotateY = useTransform(sry, [-0.5, 0.5], ["-9deg", "9deg"]);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rx.set((e.clientY - r.top) / r.height - 0.5);
    ry.set((e.clientX - r.left) / r.width - 0.5);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative mx-auto aspect-[4/5] w-[260px] sm:w-[300px] lg:w-[340px]"
    >
      {/* Ring berputar */}
      <div className="absolute -inset-5 animate-spin-slow rounded-[2rem] bg-[conic-gradient(from_0deg,_#a855f7,_#d4af37,_#b76e89,_#a855f7)] opacity-30 blur-md" />

      {/* Kartu foto */}
      <div className="glass border-glow relative h-full w-full overflow-hidden rounded-[2rem] bg-white">
        {profile.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget.style.display = "none");
            }}
          />
        ) : null}

        {/* Background jika foto tidak tersedia */}
        <div className="absolute inset-0 -z-10 grid place-items-center bg-gradient-to-br from-white to-purple-50">
          <span className="font-display text-7xl font-bold text-gradient">
            RA
          </span>
        </div>

        {/* Informasi pada foto */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 to-transparent p-5 pt-10">
          <p className="font-display text-lg text-white">Rifa Andiani</p>
          <p className="text-xs text-gold-300">Data Analyst</p>
        </div>
      </div>

      {/* Badge IPK */}
      <motion.div
        style={{ transform: "translateZ(50px)" }}
        className="absolute -right-4 top-6 animate-float glass glass-gold rounded-xl px-3 py-2 text-xs"
      >
        <span className="text-gold-300">IPK 3.20</span>
      </motion.div>

      {/* Badge keahlian */}
      <motion.div
        style={{ transform: "translateZ(50px)" }}
        className="absolute -left-5 bottom-20 animate-float glass rounded-xl px-3 py-2 text-xs"
      >
        <span className="text-plum-300">SQL · Excel · Colab</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center bg-white px-6 pt-28 pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          {/* Status peluang kerja */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-[#51485f]"
          >
            <Sparkles size={14} className="text-gold-400" />
            Tersedia untuk peluang baru
          </motion.div>

          {/* Nama */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.1] text-[#292238] sm:text-5xl lg:text-6xl"
          >
            Halo, saya{" "}
            <span className="text-gradient">Rifa Andiani</span>
          </motion.h1>

          {/* Profesi */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 text-2xl text-[#51485f] sm:text-3xl"
          >
            Seorang <RotatingRole />
          </motion.div>

          {/* Deskripsi */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-md text-base leading-relaxed text-[#6b6475]"
          >
            {profile.tagline}
          </motion.p>

          {/* Tombol */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#certificates"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("certificates")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="shine rounded-full bg-gradient-to-r from-plum-500 to-gold-500 px-7 py-3 font-semibold text-ink-900 transition-transform hover:scale-105"
            >
              Lihat Sertifikat
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 rounded-full glass border-glow px-7 py-3 font-medium text-[#292238] transition-colors hover:bg-purple-50"
            >
              <Mail size={18} />
              Kontak
            </a>
          </motion.div>

          {/* Statistik */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-12 flex gap-8"
          >
            {profile.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold text-gold-gradient">
                  {s.value}
                </p>
                <p className="text-xs text-[#777080]">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Foto profil */}
        <div className="[perspective:1000px]">
          <PhotoCard />
        </div>
      </div>

      {/* Petunjuk scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute inset-x-0 bottom-6 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-1 text-[#9991a3]"
        >
          <span className="text-[10px] uppercase tracking-widest">
            Scroll
          </span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
