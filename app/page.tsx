/**
 * Task 3 — Server Component membaca searchParams dari URL
 * dan meneruskannya ke fetch API, sehingga data dari Supabase
 * sudah terfilter saat halaman di-render (SSR-friendly).
 */

import Link from "next/link";
import DocumentList from "./components/DocumentList";
import Image from "next/image";
import { Suspense } from "react";

type SearchParams = Promise<{ status?: string; search?: string }>;

async function getDocuments(status?: string, search?: string) {
  const params = new URLSearchParams();
  if (status && status !== "semua") params.set("status", status);
  if (search) params.set("search", search);

  const query = params.toString() ? `?${params.toString()}` : "";

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/documents${query}`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { status, search } = await searchParams;
  const documents = await getDocuments(status, search);

  return (
    <main className="font-sans">

      {/* ── NAVBAR ── */}
      <nav className="bg-[#1B2D5B] px-4 md:px-8 py-4 flex flex-wrap items-center justify-between sticky top-0 z-50 shadow-lg">

  <div className="flex items-center gap-2">
    <Image src="/logo.png" alt="DOKSLI Logo" width={120} height={50} />
  </div>

  <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-white text-sm font-medium mt-3 md:mt-0 w-full md:w-auto">
    <li>
      <Link href="#" className="hover:text-yellow-300 transition-colors">
        Home
      </Link>
    </li>

    <li>
      <Link href="#about" className="hover:text-yellow-300 transition-colors">
        About
      </Link>
    </li>

    <li>
      <Link
        href="/upload"
        className="bg-yellow-400 text-[#1B2D5B] px-4 py-1.5 rounded-full font-bold hover:bg-yellow-300 active:scale-95 active:bg-yellow-500 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-yellow-300"
      >
        Upload
      </Link>
    </li>

    <li>
      <Link href="#contact" className="hover:text-yellow-300 transition-colors">
        Contact
      </Link>
    </li>
  </ul>

</nav>

      {/* ── HERO ── */}
      <section
        className="relative min-h-[520px] flex flex-col justify-center px-10 md:px-20 py-20"
        style={{ background: "linear-gradient(135deg, #0d1b3e 0%, #1b3a6b 50%, #2a4a8a 100%)" }}
      >
        <div className="absolute right-12 top-1/2 -translate-y-1/2 opacity-10 select-none pointer-events-none text-[220px]">
          🔒
        </div>
        <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight max-w-lg z-10">
          Pastikan Keaslian<br />dengan satu Jalan.
        </h1>
        <p className="text-blue-200 mt-4 max-w-md text-sm leading-relaxed z-10">
          &quot;Platform verifikasi dokumen digital terdepan. Amankan kredensial akademik dengan teknologi enkripsi tingkat tinggi.&quot;
        </p>
        <div className="flex gap-4 mt-8 z-10">
          <Link href="/signup" className="bg-[#1B2D5B] border border-blue-300 text-white px-7 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400">
            Sign Up
          </Link>
          <Link href="/login" className="border border-white text-white px-7 py-2.5 rounded-full text-sm font-semibold hover:bg-white hover:text-[#1B2D5B] active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-white/50">
            Login
          </Link>
        </div>
      </section>

      {/* ── ROLE CARDS ── */}
      <section className="bg-[#C9D8EC] py-14 px-8" id="services">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Mahasiswa", icon: <GraduationIcon /> },
            { label: "Pihak\nAkademik", icon: <AcademicIcon /> },
            { label: "Rekruter", icon: <RecruiterIcon /> },
          ].map(({ label, icon }) => (
            <div
              key={label}
              className="bg-[#E8EEF7] rounded-2xl p-8 flex flex-col items-center justify-center gap-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
            >
              <div className="text-[#1B2D5B] w-16 h-16 flex items-center justify-center">{icon}</div>
              <span className="text-[#1B2D5B] font-bold text-center text-lg whitespace-pre-line leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PLATFORM DATABASE ── */}
      <section
        className="py-20 px-8 md:px-16"
        style={{ background: "linear-gradient(160deg, #1B2D5B 0%, #2a4a8a 100%)" }}
        id="about"
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-yellow-300 text-3xl md:text-4xl font-extrabold leading-tight mb-6">
              Platform Database<br />untuk Kejujuran<br />Masa Depan.
            </h2>
            <p className="text-blue-200 text-sm leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
          </div>
          <div className="flex-shrink-0"><PhoneMockup documents={documents} /></div>
        </div>
      </section>

      {/* ── DOCUMENT LIST — dibungkus Suspense untuk Task 4 ── */}
      <Suspense fallback={<DocumentListSkeleton />}>
        <DocumentList documents={documents} />
      </Suspense>

      {/* ── HOW WE WORK ── */}
      <section className="bg-[#1B2D5B] py-20 px-8" id="contact">
        <h2 className="text-white text-3xl font-bold text-center mb-14">How We Work</h2>
        <div className="max-w-3xl mx-auto relative">
          <div className="hidden md:block absolute top-6 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-0.5 bg-gray-500 z-0" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
            {[
              { num: "1", title: "Unggah" },
              { num: "2", title: "Enkripsi" },
              { num: "3", title: "Validasi" },
            ].map(({ num, title }) => (
              <div key={num} className="flex flex-col items-center md:items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-[#1B2D5B] font-black text-lg shadow-lg">{num}</div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                  <p className="text-blue-300 text-sm leading-relaxed">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0D1B3E] py-12 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10">
          <div className="flex flex-col items-center md:items-start gap-2 min-w-[120px]">
            <Image src="/logo.png" alt="DOKSLI Logo" width={120} height={50} />
          </div>
          <div className="flex-1 grid grid-cols-2 gap-y-3 gap-x-12">
            <div className="flex flex-col gap-3">
              {["Beranda", "Tentang Kami", "Layanan", "Cara Kerja"].map((item) => (
                <Link key={item} href="#" className="text-gray-300 hover:text-white text-sm transition-colors">{item}</Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {["Pusat Bantuan (FAQ)", "Kebijakan Privasi", "Syarat & Ketentuan", "Keamanan Sistem"].map((item) => (
                <Link key={item} href="#" className="text-gray-300 hover:text-white text-sm transition-colors">{item}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-gray-700 text-center text-gray-500 text-xs">
          © 2026 DOKSLI. Seluruh Hak Cipta Dilindungi.
        </div>
      </footer>
    </main>
  );
}

/* ── Task 4: Skeleton fallback untuk DocumentList ── */
function DocumentListSkeleton() {
  return (
    <section className="py-16 px-8 bg-[#0D1B3E]">
      <div className="max-w-3xl mx-auto">
        <div className="h-8 w-48 bg-blue-900 rounded-lg mx-auto mb-4 animate-pulse" />
        <div className="h-4 w-64 bg-blue-900 rounded mx-auto mb-8 animate-pulse" />
        <div className="h-12 bg-[#1B2D5B] rounded-xl mb-6 animate-pulse" />
        <div className="flex justify-center gap-3 mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-9 w-24 bg-blue-900 rounded-full animate-pulse" />
          ))}
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-[#1B2D5B] rounded-xl p-5 h-[72px] animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── SVG ICONS (unchanged) ── */
function GraduationIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <path d="M32 12L8 24l24 12 24-12L32 12z" fill="#1B2D5B" stroke="#1B2D5B" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M20 30v12c0 5 6 9 12 9s12-4 12-9V30" stroke="#1B2D5B" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="50" cy="24" r="2" fill="#1B2D5B"/>
      <line x1="50" y1="26" x2="50" y2="40" stroke="#1B2D5B" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
function AcademicIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <rect x="10" y="16" width="44" height="36" rx="4" stroke="#1B2D5B" strokeWidth="2.5"/>
      <rect x="22" y="8" width="20" height="12" rx="3" stroke="#1B2D5B" strokeWidth="2.5"/>
      <circle cx="32" cy="34" r="7" stroke="#1B2D5B" strokeWidth="2.5"/>
      <path d="M32 41v7" stroke="#1B2D5B" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M25 48h14" stroke="#1B2D5B" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
function RecruiterIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <circle cx="26" cy="22" r="10" stroke="#1B2D5B" strokeWidth="2.5"/>
      <path d="M8 52c0-9.94 8.06-18 18-18s18 8.06 18 18" stroke="#1B2D5B" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="48" cy="28" r="8" stroke="#1B2D5B" strokeWidth="2"/>
      <line x1="54" y1="34" x2="60" y2="40" stroke="#1B2D5B" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}

type Document = { title: string; institution: string; status: string };

function PhoneMockup({ documents }: { documents: Document[] }) {
  const preview = documents.slice(0, 3);
  return (
  <div className="relative w-[260px] md:w-[300px] drop-shadow-2xl">
      <div className="bg-[#E5E7EB] rounded-[45px] p-3 border-[6px] border-slate-300 shadow-2xl">

        {/* Screen */}
        <div className="bg-white rounded-[35px] overflow-hidden min-h-[580px] flex flex-col">

          {/* Top Bar */}
          <div className="bg-[#1B2D5B] px-5 py-5">
            <h1 className="text-white font-extrabold text-xl">
              DOKSLI
            </h1>
          </div>

          {/* Search */}
          <div className="px-4 pt-4">
            <div className="bg-gray-100 rounded-xl text-center text-xs text-gray-400 py-2">
              www.doksli.com
            </div>
          </div>

          {/* Menu */}
          <div className="flex gap-4 px-4 mt-5">
            <div className="flex-1 bg-blue-500 rounded-2xl p-4 flex flex-col items-center justify-center shadow-lg">
              <div className="text-white text-3xl">☁️</div>
              <p className="text-white text-sm font-semibold mt-2">
                Upload
              </p>
            </div>

            <div className="flex-1 bg-[#1B2D5B] rounded-2xl p-4 flex flex-col items-center justify-center shadow-lg">
              <div className="text-white text-3xl">✔</div>
              <p className="text-white text-sm font-semibold mt-2">
                Verifikasi
              </p>
            </div>
          </div>

          {/* Header */}
          <div className="mx-4 mt-5 bg-blue-100 rounded-xl px-4 py-3">
            <h2 className="text-[#1B2D5B] font-bold">
              Dokumen Terbaru
            </h2>
          </div>

          {/* Document List */}
          <div className="px-4 mt-4 space-y-4 flex-1">

            {/* Card 1 */}
            <div className="bg-white border border-gray-100 rounded-2xl p-3 shadow-md flex items-center gap-3">
              <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center text-white font-bold">
                PDF
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#1B2D5B]">
                  CV_Magang.pdf
                </h3>

                <p className="text-xs text-gray-500">
                  Universitas Indonesia
                </p>

                <span className="inline-block mt-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  ✔ Terverifikasi
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-gray-100 rounded-2xl p-3 shadow-md flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-white font-bold">
                PDF
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#1B2D5B]">
                  Proposal_UIUX.pdf
                </h3>

                <p className="text-xs text-gray-500">
                  Institut Teknologi Bandung
                </p>

                <span className="inline-block mt-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  ✔ Terverifikasi
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-gray-100 rounded-2xl p-3 shadow-md flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold">
                PDF
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#1B2D5B]">
                  Sertifikat.pdf
                </h3>

                <p className="text-xs text-gray-500">
                  Dicoding Academy
                </p>

                <span className="inline-block mt-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  ✔ Terverifikasi
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Nav */}
          <div className="border-t bg-white px-6 py-3 flex justify-between text-xs text-gray-500">
            <div className="flex flex-col items-center">
              <span>🏠</span>
              <span>Home</span>
            </div>

            <div className="flex flex-col items-center">
              <span>📄</span>
              <span>Dokumen</span>
            </div>

            <div className="flex flex-col items-center">
              <span>👤</span>
              <span>Akun</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}