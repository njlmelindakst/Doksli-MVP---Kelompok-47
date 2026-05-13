"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* ── LEFT PANEL (branding) ── */}
      <div
        className="hidden md:flex flex-col justify-between w-2/5 lg:w-1/2 p-10 lg:p-16"
        style={{ background: "linear-gradient(155deg, #0d1b3e 0%, #1b3a6b 55%, #2a4a8a 100%)" }}
      >
        <div>
          <Image src="/logo.png" alt="DOKSLI" width={130} height={54} priority />
        </div>

        <div className="flex flex-col gap-6">
          <div className="w-14 h-1 bg-yellow-400 rounded-full" />
          <h2 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight">
            Selamat Datang<br />Kembali.
          </h2>
          <p className="text-blue-300 text-sm leading-relaxed max-w-sm">
            Masuk ke akun DOKSLI Anda dan terus pantau keaslian
            dokumen akademik dengan teknologi enkripsi terdepan.
          </p>

          {/* Stats */}
          <div className="flex gap-8 mt-4">
            {[
              { value: "10K+", label: "Pengguna Aktif" },
              { value: "50K+", label: "Dokumen Terverifikasi" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-yellow-300 text-2xl font-black">{value}</p>
                <p className="text-blue-400 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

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
          <h1 className="text-[#0d1b3e] text-2xl font-extrabold mb-1">Masuk ke Akun</h1>
          <p className="text-gray-400 text-sm mb-7">
            Belum punya akun?{" "}
            <Link href="/signup" className="text-[#1B2D5B] font-bold hover:text-blue-600 transition-colors">
              Daftar gratis
            </Link>
          </p>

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

          {/* Password */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-[#0d1b3e] tracking-wide uppercase">
                Kata Sandi
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-blue-500 hover:text-blue-700 font-medium transition-colors"
              >
                Lupa kata sandi?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan kata sandi"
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

          {/* Remember me */}
          <div className="flex items-center gap-2.5 mb-6">
            <button
              type="button"
              onClick={() => setRemember(!remember)}
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                remember
                  ? "bg-[#1B2D5B] border-[#1B2D5B]"
                  : "border-gray-300 bg-white"
              }`}
            >
              {remember && (
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                  <path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <span className="text-sm text-gray-500 select-none cursor-pointer" onClick={() => setRemember(!remember)}>
              Ingat saya selama 30 hari
            </span>
          </div>

          {/* Submit */}
          <button
            type="button"
            className="w-full bg-[#1B2D5B] text-white py-3 rounded-xl font-bold text-sm tracking-wide hover:bg-[#253f80] active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-lg shadow-blue-900/20"
          >
            Masuk
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-300">atau</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Google login */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-gray-200 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <GoogleIcon />
            Masuk dengan Google
          </button>

          {/* Security note */}
          <div className="flex items-center gap-2 mt-6 px-3 py-2.5 bg-blue-50 rounded-xl">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1B2D5B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <p className="text-xs text-blue-700">Koneksi Anda dilindungi enkripsi SSL 256-bit</p>
          </div>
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
