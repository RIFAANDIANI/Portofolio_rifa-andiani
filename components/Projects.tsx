
"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, BarChart3 } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Auto-MPG Dashboard",
    category: "Data Analytics & Visualization",
    description:
      "Dashboard interaktif untuk menganalisis efisiensi bahan bakar kendaraan berdasarkan berat kendaraan, horsepower, tahun model, dan jumlah silinder.",
    image: "/images/projects/auto-mpg-dashboard.png",
    technologies: ["Python", "Pandas", "Panel", "hvPlot"],
  },
  {
    title: "FinanKu – Credit Card Default Prediction",
    category: "Machine Learning",
    description:
      "Proyek analisis data dan prediksi gagal bayar kartu kredit menggunakan Logistic Regression dan Random Forest untuk membandingkan performa model.",
    image: "/images/projects/finanku-dashboard.png",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
  },
  {
    title: "Analisis Tingkat Pengangguran Terbuka",
    category: "Exploratory Data Analysis",
    description:
      "Analisis data tingkat pengangguran terbuka berdasarkan provinsi di Indonesia untuk memahami pola dan perubahan tingkat pengangguran.",
    image: "/images/projects/analisis-pengangguran.png",
    technologies: ["Python", "Pandas", "Data Analysis"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 bg-white px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Portofolio"
          title="Proyek Data Analytics"
        />

        <p className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-[#777080]">
          Beberapa proyek yang saya kerjakan sebagai bentuk penerapan
          kemampuan dalam pengolahan data, analisis, visualisasi,
          dan machine learning.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass border-glow group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Gambar proyek */}
              <div className="relative aspect-[16/10] overflow-hidden bg-purple-50">
                <img
                  src={project.image}
                  alt={`Preview ${project.title}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-plum-600 shadow-sm">
                  {project.category}
                </div>
              </div>

              {/* Informasi proyek */}
              <div className="p-6">
                <div className="mb-3 flex items-center gap-2">
                  <BarChart3
                    size={19}
                    className="shrink-0 text-plum-500"
                  />
                  <h3 className="font-display text-lg font-bold text-[#292238]">
                    {project.title}
                  </h3>
                </div>

                <p className="mb-5 min-h-[100px] text-sm leading-relaxed text-[#777080]">
                  {project.description}
                </p>

                {/* Teknologi */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-xs font-medium text-plum-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link GitHub */}
                <a
                  href="https://github.com/RIFAANDIANI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-plum-500 to-gold-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Github size={17} />
                  Lihat GitHub
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
