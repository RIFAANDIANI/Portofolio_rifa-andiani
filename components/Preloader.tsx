
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-white"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto mb-6 h-20 w-20"
            >
              {/* Animasi lingkaran ungu dan emas */}
              <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,_#a855f7,_#d4af37,_transparent)] opacity-80 blur-[2px]" />

              {/* Lingkaran tengah */}
              <div className="absolute inset-[3px] grid place-items-center rounded-full bg-white shadow-sm">
                <span className="font-display text-2xl font-bold text-gradient">
                  RA
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-display text-sm uppercase tracking-[0.4em] text-[#777080]"
            >
              Rifa Andiani
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
