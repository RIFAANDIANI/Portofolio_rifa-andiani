
"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Instagram,
  Linkedin,
  MapPin,
  Send,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { contact, profile } from "@/lib/data";

const items = [
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: Phone,
    label: "Telepon / WhatsApp",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^0-9]/g, "")}`,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: `@${contact.instagram}`,
    href: contact.instagramUrl,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Rifa Andiani",
    href: contact.linkedin,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker="Kontak"
          title="Mari Terhubung"
        />

        <div className="glass border-glow overflow-hidden rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <div className="grid gap-10 md:grid-cols-2">
            {/* Informasi kontak */}
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#292238]">
                Tertarik bekerja sama?
              </h3>

              <p className="mt-3 leading-relaxed text-[#62596f]">
                Saya terbuka untuk peluang magang, kerja, maupun
                kolaborasi di bidang data. Jangan ragu untuk
                menghubungi saya melalui kanal berikut.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm text-[#777080]">
                <MapPin size={16} className="shrink-0 text-plum-500" />
                {profile.location}
              </div>

              <a
                href={`mailto:${contact.email}`}
                className="shine mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum-500 to-gold-500 px-7 py-3 font-semibold text-ink-900 transition-transform hover:scale-105"
              >
                <Send size={18} />
                Kirim Email
              </a>
            </div>

            {/* Kartu media sosial */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {items.map((it, i) => (
                <motion.a
                  key={it.label}
                  href={it.href}
                  target={
                    it.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all hover:border-gold-300 hover:bg-purple-50/40 hover:shadow-md"
                  data-cursor
                >
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-plum-100 to-gold-100 text-plum-600 transition-transform group-hover:scale-110">
                    <it.icon size={18} />
                  </span>

                  <p className="text-xs text-[#898194]">
                    {it.label}
                  </p>

                  <p className="truncate text-sm font-medium text-[#292238] transition-colors group-hover:text-plum-600">
                    {it.value}
                  </p>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
