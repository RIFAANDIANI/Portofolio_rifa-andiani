
"use client";

import { GraduationCap, MapPin, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile, education } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Tentang Saya" title="Profil Singkat" />

        <div className="grid items-start gap-8 lg:grid-cols-5">
          {/* Deskripsi Profil */}
          <Reveal className="lg:col-span-3">
            <div className="glass border-glow relative rounded-3xl bg-white p-8 shadow-sm">
              <Quote className="mb-4 text-gold-400/80" size={32} />

              <p className="text-lg leading-relaxed text-[#51485f]">
                {profile.about}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-[#777080]">
                <MapPin size={16} className="text-plum-500" />
                {profile.location}
              </div>
            </div>
          </Reveal>

          {/* Pendidikan */}
          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="glass glass-gold rounded-3xl bg-white p-8 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-plum-500 to-gold-500 text-ink-900">
                  <GraduationCap size={20} />
                </span>

                <h3 className="font-display text-xl font-semibold text-[#292238]">
                  Pendidikan
                </h3>
              </div>

              {education.map((e) => (
                <div
                  key={e.degree}
                  className="rounded-2xl border border-purple-100 bg-purple-50/40 p-5"
                >
                  <p className="font-semibold text-[#292238]">
                    {e.degree}
                  </p>

                  <p className="text-sm text-plum-600">
                    {e.school}
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#b8860b]">
                    {e.detail}
                  </p>
                </div>
              ))}

              {/* Statistik */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {profile.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-purple-100 bg-white p-3 text-center shadow-sm"
                  >
                    <p className="font-display text-xl font-bold text-gold-gradient">
                      {s.value}
                    </p>

                    <p className="mt-1 text-[10px] leading-tight text-[#777080]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
