
"use client";

import { motion } from "framer-motion";
import { Cpu, Heart, Languages as LangIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { hardSkills, softSkills, languages } from "@/lib/data";

function Bar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-[#51485f]">{name}</span>
        <span className="font-medium text-[#b8860b]">{level}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-purple-100">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-plum-500 to-gold-500"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Keahlian"
          title="Skill & Kemampuan"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Hard skills */}
          <Reveal>
            <div className="glass border-glow h-full rounded-3xl bg-white p-8 shadow-sm">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-plum-500 to-gold-500 text-ink-900">
                  <Cpu size={20} />
                </span>

                <h3 className="font-display text-xl font-semibold text-[#292238]">
                  Hard Skill
                </h3>
              </div>

              <div className="space-y-5">
                {hardSkills.map((s) => (
                  <Bar key={s.name} {...s} />
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            {/* Soft skills */}
            <Reveal delay={0.1}>
              <div className="glass glass-gold rounded-3xl bg-white p-8 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-mauve-500 to-plum-500 text-white">
                    <Heart size={20} />
                  </span>

                  <h3 className="font-display text-xl font-semibold text-[#292238]">
                    Soft Skill
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {softSkills.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.08 }}
                      className="cursor-default rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-sm text-[#51485f] transition-colors hover:border-gold-400 hover:bg-gold-50 hover:text-[#9a7415]"
                      data-cursor
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Languages */}
            <Reveal delay={0.2}>
              <div className="glass rounded-3xl bg-white p-8 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold-500 to-plum-500 text-ink-900">
                    <LangIcon size={20} />
                  </span>

                  <h3 className="font-display text-xl font-semibold text-[#292238]">
                    Bahasa
                  </h3>
                </div>

                <div className="space-y-4">
                  {languages.map((l) => (
                    <div key={l.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-[#51485f]">{l.name}</span>
                        <span className="text-xs font-medium text-plum-600">
                          {l.level}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-purple-100">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${l.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1 }}
                          className="h-full rounded-full bg-gradient-to-r from-gold-400 to-plum-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
