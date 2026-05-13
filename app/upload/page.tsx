"use client";

import { useState } from "react";
import Image from "next/image";

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC]">

      {/* Navbar */}
      <nav className="w-full bg-[#1B2D5B] px-8 py-5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="DOKSLI"
            width={60}
            height={60}
            className="object-contain"
          />

          <h1 className="text-white text-2xl font-bold tracking-wide">
            DOKSLI
          </h1>
        </div>

        <div className="flex items-center gap-8 text-white font-medium">
          <a href="/" className="hover:text-yellow-300 transition">
            Home
          </a>

          <a href="/upload" className="text-yellow-400 font-bold">
            Upload
          </a>

          <a href="#" className="hover:text-yellow-300 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Main */}
      <div className="flex justify-center items-center px-6 py-16">

        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-10">

          {/* Title */}
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-[#1B2D5B] mb-3">
              Upload Dokumen
            </h1>

            <p className="text-gray-500">
              Upload dokumen akademik Anda untuk diverifikasi dengan aman.
            </p>
          </div>

          {/* Upload Box */}
          <label className="border-2 border-dashed border-blue-300 rounded-3xl p-14 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">

            <div className="bg-blue-100 p-5 rounded-full mb-5">
              <svg
                width="42"
                height="42"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B2D5B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>

            <h2 className="text-xl font-bold text-[#1B2D5B] mb-2">
              Pilih File
            </h2>

            <p className="text-gray-400 text-sm text-center mb-4">
              Drag & drop file di sini atau klik untuk upload
            </p>

            <span className="bg-[#1B2D5B] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#2B478B] transition">
              Upload File
            </span>

            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          {/* File Info */}
          {selectedFile && (
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-5">

              <h3 className="font-bold text-[#1B2D5B] mb-2">
                File Dipilih
              </h3>

              <p className="text-gray-700">
                {selectedFile.name}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            className="w-full mt-8 bg-yellow-400 hover:bg-yellow-300 text-[#1B2D5B] py-4 rounded-2xl font-bold text-lg transition shadow-lg"
          >
            Verifikasi Dokumen
          </button>

        </div>
      </div>
    </div>
  );
}