/**
 * ═══════════════════════════════════════════════════════════════
 *  DATA PORTOFOLIO — Edit semua konten di file ini.
 *  Cukup ubah teks di bawah, website otomatis ter-update.
 * ═══════════════════════════════════════════════════════════════
 */

export const profile = {
  name: "Rifa Andiani Meilawati Yulianto",
  shortName: "Rifa Andiani",
  // Foto: taruh file di public/images/profile.jpg (lihat README).
  // Kosongkan string ("") kalau mau pakai inisial saja.
  photo: "/images/profile.jpg",
  roles: [
    "Data Analyst",
    "Data Enthusiast",
    "Python & SQL Learner",
    "Data Visualization Enthusiast",
  ],

  tagline:
    "Saya tertarik mengolah data menjadi informasi yang bermakna melalui analisis, visualisasi, dan pendekatan berbasis data untuk mendukung pengambilan keputusan.",

  about:
    "Saya merupakan lulusan S1 Teknik Informatika dari Universitas Pelita Bangsa yang memiliki ketertarikan pada bidang Data Analytics dan Data Science. Saya memiliki pengalaman magang sebagai Data Analyst di PT Vinix Seven Aurum, dengan keterlibatan dalam proses pengumpulan, pembersihan, pengolahan, analisis, serta visualisasi data. Saya juga terus mengembangkan kemampuan melalui berbagai proyek pribadi, pelatihan, dan eksplorasi teknologi seperti Python, SQL, Microsoft Excel, Google Colab, dan Streamlit. Saya senang mempelajari hal baru, berpikir analitis, serta mengubah data menjadi insight yang mudah dipahami.",

  location: "Bekasi, Jawa Barat",

  stats: [
    { value: "3.20", label: "IPK / 4.00" },
    { value: "4 bln", label: "Pengalaman Magang" },
    { value: "4+", label: "Sertifikasi & Pelatihan" },
  ],
};
export const contact = {
  email: "rifaandiani123@gmail.com",
  phone: "0895-3953-13121",
  instagram: "rfndianiiii_",
  instagramUrl: "https://instagram.com/rfndianiiii_",
  linkedin: "https://www.linkedin.com/in/rifaandianimeilawatiyulianto/",
};

export const education = [
  {
    degree: "S1 Teknik Informatika",
    school: "Universitas Pelita Bangsa",
    period: "Lulus",
    detail: "IPK 3.20 / 4.00",
  },
];

export const experience = [
  {
    role: "Data Analytics Intern",
    company: "PT Vinix Seven Aurum",
    period: "28 Agustus — 28 Desember 2025",
    points: [
      "Mengumpulkan data dari berbagai sumber: database, laporan, dan survei.",
      "Membersihkan dan memeriksa data agar bebas dari kesalahan atau duplikasi.",
      "Menganalisis data untuk menemukan pola, tren, dan hubungan antar variabel.",
      "Menyajikan hasil analisis dalam bentuk grafik, tabel, dan dashboard yang mudah dipahami.",
    ],
  },
];

export const hardSkills = [
  { name: "Microsoft Excel", level: 90 },
  { name: "Google Sheets", level: 88 },
  { name: "Google Colab", level: 80 },
  { name: "MySQL / SQL", level: 82 },
  { name: "Analisis & Pelaporan Data", level: 85 },
  { name: "HTML, PHP, JavaScript", level: 70 },
];

export const softSkills = [
  "Berpikir Analitis",
  "Pemecahan Masalah",
  "Ketelitian",
  "Komunikasi & Kerja Sama Tim",
  "Manajemen Waktu",
  "Adaptasi & Kemauan Belajar",
];

export const languages = [
  { name: "Bahasa Indonesia", level: "Aktif", percent: 100 },
  { name: "English", level: "Sedang les privat", percent: 55 },
];

export const navLinks = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang" },
  { id: "experience", label: "Pengalaman" },
  { id: "skills", label: "Keahlian" },
  { id: "certificates", label: "Sertifikat" },
  { id: "contact", label: "Kontak" },
];
