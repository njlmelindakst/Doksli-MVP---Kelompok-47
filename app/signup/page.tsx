"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [role, setRole] = useState<string>("");

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* ── LEFT PANEL (branding) — hidden on mobile ── */}
      <div
        className="hidden md:flex flex-col justify-between w-2/5 lg:w-1/2 p-10 lg:p-16"
        style={{ background: "linear-gradient(155deg, #0d1b3e 0%, #1b3a6b 55%, #2a4a8a 100%)" }}
      >
        {/* Logo */}
        <div>
          <Image src="/logo.png" alt="DOKSLI" width={130} height={54} priority />
        </div>

        {/* Center quote */}
        <div className="flex flex-col gap-6">
          <div className="w-14 h-1 bg-yellow-400 rounded-full" />
          <h2 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight">
            Satu Platform.<br />Ribuan Kepercayaan.
          </h2>
          <p className="text-blue-300 text-sm leading-relaxed max-w-sm">
            Bergabung dengan DOKSLI — platform verifikasi dokumen digital yang
            menggunakan enkripsi tingkat tinggi untuk menjamin keaslian
            kredensial akademik Anda.
          </p>
        </div>

        {/* Footer note */}
        <p className="text-blue-500 text-xs">
          © 2026 DOKSLI. Seluruh Hak Cipta Dilindungi.
        </p>
      </div>

      {/* ── RIGHT PANEL (form) ── */}
      <div className="flex-1 flex flex-col justify-center items-center bg-[#F4F7FC] px-6 py-12 md:px-10 lg:px-20">

        {/* Mobile logo */}
        <div className="mb-8 md:hidden">
          <Image src="/logo.png" alt="DOKSLI" width={110} height={46} priority />
        </div>

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-blue-100 p-8 lg:p-10">
          <h1 className="text-[#0d1b3e] text-2xl font-extrabold mb-1">Buat Akun Baru</h1>
          <p className="text-gray-400 text-sm mb-7">Daftarkan diri Anda untuk mulai menggunakan DOKSLI</p>

          {/* Full name */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-[#0d1b3e] mb-1.5 tracking-wide uppercase">
              Nama Lengkap
            </label>
            <input
              type="text"
              placeholder="Masukkan nama lengkap Anda"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-[#0d1b3e] mb-1.5 tracking-wide uppercase">
              Email
            </label>
            <input
              type="email"
              placeholder="nama@email.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-[#0d1b3e] mb-1.5 tracking-wide uppercase">
              Peran
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition bg-white appearance-none cursor-pointer"
            >
              <option value="" disabled>Pilih peran Anda</option>
              <option value="mahasiswa">Mahasiswa</option>
              <option value="akademik">Pihak Akademik</option>
              <option value="rekruter">Rekruter</option>
            </select>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-[#0d1b3e] mb-1.5 tracking-wide uppercase">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Min. 8 karakter"
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-[#0d1b3e] mb-1.5 tracking-wide uppercase">
              Konfirmasi Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Ulangi kata sandi"
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="button"
            className="w-full bg-[#1B2D5B] text-white py-3 rounded-xl font-bold text-sm tracking-wide hover:bg-[#253f80] active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-lg shadow-blue-900/20"
          >
            Daftar Sekarang
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-300">atau</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Google sign up */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-gray-200 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <GoogleIcon />
            Daftar dengan Google
          </button>

          {/* Login link */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-[#1B2D5B] font-bold hover:text-blue-600 transition-colors">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Icons ── */
function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );
}
function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}
