
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  FileText,
  Eye,
  Download,
  ExternalLink,
  X,
  Lock,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certificates, type Certificate } from "@/lib/certificates";

function Viewer({
  cert,
  onClose,
}: {
  cert: Certificate;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] grid place-items-center bg-[#292238]/75 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="glass border-glow flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white"
      >
        {/* Header PDF */}
        <div className="flex items-center justify-between gap-4 border-b border-purple-100 p-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-plum-500 to-gold-500 text-ink-900">
              <FileText size={18} />
            </span>

            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-semibold text-[#292238]">
                {cert.title}
              </h3>

              <p className="truncate text-xs text-plum-600">
                {cert.issuer} · {cert.year}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-purple-100 bg-purple-50 text-[#51485f] transition-colors hover:bg-purple-100 hover:text-plum-600"
            aria-label="Tutup"
            data-cursor
          >
            <X size={18} />
          </button>
        </div>

        {/* Area PDF */}
        <div className="relative flex-1 bg-[#f5f3f8]">
          {cert.file ? (
            <iframe
              src={`${cert.file}#view=FitH`}
              title={cert.title}
              className="h-full w-full"
            />
          ) : (
            <div className="grid h-full place-items-center p-8 text-center">
              <div>
                <Lock
                  className="mx-auto mb-4 text-plum-300"
                  size={40}
                />

                <p className="font-medium text-[#51485f]">
                  File PDF belum ditambahkan.
                </p>

                <p className="mx-auto mt-2 max-w-sm text-sm text-[#777080]">
                  Taruh file di{" "}
                  <code className="text-[#b8860b]">
                    public/certificates/
                  </code>{" "}
                  lalu isi path-nya di{" "}
                  <code className="text-plum-600">
                    lib/certificates.ts
                  </code>.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Tombol PDF */}
        {cert.file && (
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-purple-100 bg-white p-4">
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-sm text-[#51485f] transition-colors hover:border-plum-300 hover:text-plum-600"
              data-cursor
            >
              <ExternalLink size={16} />
              Buka di tab baru
            </a>

            <a
              href={cert.file}
              download
              className="shine flex items-center gap-2 rounded-full bg-gradient-to-r from-plum-500 to-gold-500 px-4 py-2 text-sm font-semibold text-ink-900"
              data-cursor
            >
              <Download size={16} />
              Download
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null);

  return (
    <section
      id="certificates"
      className="relative z-10 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Pelatihan & Sertifikasi"
          title="Galeri Sertifikat"
        />

        <p className="mx-auto mb-12 max-w-xl text-center text-[#777080]">
          Klik sebuah kartu untuk melihat sertifikat dalam bentuk PDF
          langsung di halaman ini.
        </p>

        {/* Daftar sertifikat */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <motion.button
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              onClick={() => setActive(c)}
              className="group relative overflow-hidden rounded-3xl border border-purple-100 bg-white text-left shadow-sm transition-shadow hover:shadow-lg hover:shadow-purple-100/60"
              data-cursor
            >
              {/* Aksen warna kartu */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${
                  c.color ?? "from-plum-500/20 to-plum-600/5"
                } opacity-30`}
              />

              <div className="glass relative flex h-full flex-col bg-white/90 p-7">
                <div className="mb-6 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-plum-500 to-gold-500 text-ink-900 transition-transform group-hover:scale-110 group-hover:rotate-6">
                    <Award size={22} />
                  </span>

                  <span className="rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-medium text-[#9a7415]">
                    {c.year}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug text-[#292238]">
                  {c.title}
                </h3>

                <p className="mt-1 text-sm font-medium text-[#b8860b]">
                  {c.issuer}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-plum-600">
                  {c.file ? (
                    <>
                      <Eye size={16} />
                      <span>Lihat PDF</span>
                    </>
                  ) : (
                    <>
                      <FileText size={16} className="opacity-60" />
                      <span className="opacity-60">
                        Belum ada file
                      </span>
                    </>
                  )}

                  <span className="ml-auto translate-x-0 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Popup viewer sertifikat */}
      <AnimatePresence>
        {active && (
          <Viewer
            cert={active}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
