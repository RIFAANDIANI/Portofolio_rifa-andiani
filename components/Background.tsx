"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Background() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a1330_0%,_#0a0812_55%)]" />

      {/* aurora blobs yang bergerak saat scroll */}
      <motion.div
        style={{ y: y1 }}
        className="aurora -left-32 -top-20 h-[460px] w-[460px]"
        animate={{ opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <div className="h-full w-full rounded-full bg-plum-600/40" />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="aurora right-[-120px] top-[30%] h-[420px] w-[420px]"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      >
        <div className="h-full w-full rounded-full bg-gold-500/25" />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="aurora bottom-[-120px] left-[20%] h-[500px] w-[500px]"
        animate={{ opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
      >
        <div className="h-full w-full rounded-full bg-mauve-500/30" />
      </motion.div>

      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
