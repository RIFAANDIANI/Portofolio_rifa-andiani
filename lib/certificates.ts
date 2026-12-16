/**
 * ═══════════════════════════════════════════════════════════════
 *  SERTIFIKAT (PDF)
 *  Cara menambahkan sertifikat:
 *  1. Taruh file PDF di folder:  public/certificates/
 *     contoh:  public/certificates/revou-data-analytics.pdf
 *  2. Tambahkan 1 object baru di array di bawah ini.
 *  3. Isi "file" dengan "/certificates/nama-file.pdf".
 *
 *  Kalau "file" dikosongkan (""), kartu tetap tampil tapi
 *  tombol "Lihat PDF" nonaktif (berguna buat placeholder).
 * ═══════════════════════════════════════════════════════════════
 */

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  file: string; // path PDF di dalam /public, mis. "/certificates/xxx.pdf"
  color?: string; // aksen gradient kartu (opsional)
};

export const certificates: Certificate[] = [
  {
    title: "Intro to Data Analytics",
    issuer: "RevoU",
    year: "2026",
    file: "/certificates/revou-intro-data-analytics.pdf",
    color: "from-plum-500/30 to-plum-600/10",
  },
  {
    title: "Sertifikat Magang — Divisi Data Sains",
    issuer: "PT Vinix Seven Aurum",
    year: "2025",
    file: "/certificates/vinix7-sertifikat-magang-data-sains.pdf",
    color: "from-mauve-500/30 to-plum-500/10",
  },
  {
    title: "Your Value, Your Future — Webinar Minat Karir & Work Values",
    issuer: "VINIX7",
    year: "2026",
    file: "/certificates/vinix7-your-value-your-future.pdf",
    color: "from-gold-500/30 to-gold-600/10",
  },
  {
    title: "HIMATIF Network Class",
    issuer: "Himpunan Mahasiswa Teknik Informatika UPB",
    year: "2025",
    file: "/certificates/himatif-network-class.pdf",
    color: "from-plum-500/30 to-gold-500/10",
  },
];
