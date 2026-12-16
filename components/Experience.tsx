
"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          kicker="Perjalanan"
          title="Pengalaman Magang"
        />

        <div className="relative">
          {/* Garis timeline */}
          <div className="absolute left-5 top-2 h-full w-[2px] bg-gradient-to-b from-plum-500 via-gold-500 to-transparent md:left-1/2" />

          {experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative mb-10 pl-14 md:pl-0"
            >
              {/* Titik timeline */}
              <span className="absolute left-[11px] top-2 z-10 grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-plum-500 to-gold-500 md:left-1/2 md:-translate-x-1/2">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>

              {/* Kartu pengalaman */}
              <div className="glass border-glow rounded-3xl bg-white p-7 shadow-sm md:ml-[calc(50%+2rem]">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-plum-100 to-gold-100 text-plum-600">
                    <Briefcase size={20} />
                  </span>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#292238]">
                      {exp.role}
                    </h3>

                    <p className="text-sm text-plum-600">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Periode magang */}
                <p className="mb-4 inline-block rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-medium text-[#9a7415]">
                  {exp.period}
                </p>

                {/* Deskripsi pekerjaan */}
                <ul className="space-y-3">
                  {exp.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm leading-relaxed text-[#51485f]"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-plum-500"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
