
"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-purple-100 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-[#777080]">
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan Next.js.
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-sm text-[#51485f] shadow-sm transition-all hover:border-plum-300 hover:bg-purple-50 hover:text-plum-600"
          data-cursor
        >
          Kembali ke atas
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
