
"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  kicker,
  title,
}: {
  kicker: string;
  title: string;
}) {
  return (
    <div className="mb-14 text-center">
      {/* Teks kategori */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#b8860b]"
      >
        {kicker}
      </motion.p>

      {/* Judul bagian */}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl"
      >
        <span className="text-gradient">{title}</span>
      </motion.h2>

      {/* Garis dekorasi */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="mx-auto mt-5 h-[2px] w-24 origin-center bg-gradient-to-r from-transparent via-gold-500 to-transparent"
      />
    </div>
  );
}
