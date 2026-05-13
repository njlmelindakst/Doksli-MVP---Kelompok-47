"use client";

/**
 * Task 3 — URL sebagai State:
 *   - useSearchParams() membaca ?status= & ?search= dari URL
 *   - useRouter().push() mengupdate URL tanpa reload penuh
 *   - Filter & pencarian persisten saat refresh
 *
 * Task 4 — Kecepatan UX:
 *   - useOptimistic() menghapus kartu dari UI instan sebelum server selesai
 *   - useTransition() menjaga UI responsif selama Server Action berjalan
 *
 * Improvement — Responsivitas & Notifikasi:
 *   - Semua button memiliki state loading, disabled, hover, active
 *   - Toast notifikasi berhasil/gagal untuk setiap aksi
 *   - Konfirmasi dialog sebelum hapus
 */

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useOptimistic, useTransition, useState, useCallback } from "react";
import { deleteDocument } from "@/app/actions/deleteDocument";
import { Toast, useToast } from "./Toast";

type Document = {
  id: string;
  title: string;
  owner: string;
  institution: string;
  type: string;
  status: string;
  date: string;
};

type FilterValue = "semua" | "verified" | "pending";

export default function DocumentList({ documents }: { documents: Document[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toasts, addToast, removeToast } = useToast();

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  // ── Task 3: Baca state dari URL ──────────────────────────────────────────
  const filter = (searchParams.get("status") ?? "semua") as FilterValue;
  const search = searchParams.get("search") ?? "";

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "" || value === "semua") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  // ── Task 4: Optimistic delete ─────────────────────────────────────────────
  const [isPending, startTransition] = useTransition();

  const [optimisticDocs, removeOptimistic] = useOptimistic(
    documents,
    (current: Document[], deletedId: string) =>
      current.filter((d) => d.id !== deletedId)
  );

  const handleDeleteClick = (id: string) => {
    setConfirmId(id);
  };

  const handleDeleteConfirm = () => {
    if (!confirmId) return;
    const id = confirmId;
    setConfirmId(null);
    setDeletingId(id);

    startTransition(async () => {
      removeOptimistic(id);
      try {
        await deleteDocument(id);
        addToast("Dokumen berhasil dihapus.", "success");
        router.refresh();
      } catch {
        addToast("Gagal menghapus dokumen. Coba lagi.", "error");
        router.refresh();
      } finally {
        setDeletingId(null);
      }
    });
  };

  const handleDeleteCancel = () => {
    setConfirmId(null);
  };

  const handleClearSearch = () => {
    updateParam("search", "");
    addToast("Pencarian dikosongkan.", "info");
  };

  const handleFilterChange = (f: FilterValue) => {
    if (f === filter) return;
    updateParam("status", f);
    const label =
      f === "semua" ? "Semua dokumen" : f === "verified" ? "Verified" : "Pending";
    addToast(`Filter: ${label}`, "info");
  };

  const filtered = optimisticDocs.filter((d) => {
    const matchesStatus = filter === "semua" || d.status === filter;
    const matchesSearch =
      search === "" ||
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.owner.toLowerCase().includes(search.toLowerCase()) ||
      d.institution.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filterLabels: Record<FilterValue, string> = {
    semua: "Semua",
    verified: "Verified",
    pending: "Pending",
  };

  return (
    <>
      {/* ── Toast Notifications ── */}
      <Toast toasts={toasts} onRemove={removeToast} />

      {/* ── Konfirmasi Hapus ── */}
      {confirmId && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={handleDeleteCancel}
        >
          <div
            className="bg-[#1B2D5B] rounded-2xl p-7 max-w-sm mx-4 shadow-2xl border border-blue-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-4xl text-center mb-4">🗑️</div>
            <h3 className="text-white font-bold text-lg text-center mb-2">
              Hapus Dokumen?
            </h3>
            <p className="text-blue-300 text-sm text-center mb-6">
              Dokumen yang dihapus tidak dapat dikembalikan. Yakin ingin melanjutkan?
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDeleteCancel}
                className="
                  flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold
                  border border-blue-500 text-blue-300
                  hover:bg-blue-900 hover:text-white hover:border-blue-400
                  active:scale-95
                  transition-all duration-150
                  focus:outline-none focus:ring-2 focus:ring-blue-400
                "
              >
                Batal
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="
                  flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold
                  bg-red-600 text-white
                  hover:bg-red-500
                  active:scale-95 active:bg-red-700
                  transition-all duration-150
                  focus:outline-none focus:ring-2 focus:ring-red-400
                "
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="py-16 px-8 bg-[#0D1B3E]" id="dokumen">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-white text-3xl font-bold text-center mb-4">
            Dokumen Terdaftar
          </h2>

          {/* ── Search Bar ── */}
          <div className="relative mb-6">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400 text-sm pointer-events-none">
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => updateParam("search", e.target.value)}
              placeholder="Cari dokumen, pemilik, atau institusi…"
              className="
                w-full bg-[#1B2D5B] text-white text-sm rounded-xl pl-10 pr-12 py-3
                border border-blue-700
                hover:border-blue-500
                focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/30
                placeholder-blue-500 transition-all duration-200
              "
            />
            {search && (
              <button
                onClick={handleClearSearch}
                aria-label="Hapus pencarian"
                className="
                  absolute right-3 top-1/2 -translate-y-1/2
                  w-7 h-7 rounded-full flex items-center justify-center
                  text-blue-400 hover:text-white hover:bg-blue-700
                  active:scale-90
                  transition-all duration-150 text-xs
                  focus:outline-none focus:ring-2 focus:ring-blue-400
                "
              >
                ✕
              </button>
            )}
          </div>

          {/* ── Filter Buttons ── */}
          <div className="flex justify-center gap-3 mb-4 flex-wrap">
            {(["semua", "verified", "pending"] as FilterValue[]).map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => handleFilterChange(f)}
                  aria-pressed={isActive}
                  className={`
                    px-5 py-2 rounded-full text-sm font-semibold
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-yellow-400/50
                    active:scale-95
                    ${
                      isActive
                        ? "bg-yellow-400 text-[#1B2D5B] shadow-lg shadow-yellow-400/20 scale-105"
                        : "border border-blue-400 text-blue-300 hover:bg-blue-800 hover:border-blue-300 hover:text-white"
                    }
                  `}
                >
                  {filterLabels[f]}
                </button>
              );
            })}
          </div>

          <p className="text-blue-600 text-xs text-center mb-8">
            Filter &amp; pencarian tersimpan di URL — coba refresh halaman ini ✓
          </p>

          {/* ── Document Cards ── */}
          {filtered.length === 0 ? (
            <div className="text-center text-blue-400 py-12 text-sm">
              Tidak ada dokumen yang cocok.
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((doc) => {
                const isDeleting = deletingId === doc.id;
                return (
                  <div
                    key={doc.id}
                    className={`
                      bg-[#1B2D5B] rounded-xl p-5 flex items-center justify-between
                      hover:bg-[#243d7a] transition-all duration-200 group
                      ${isDeleting ? "opacity-40 pointer-events-none" : ""}
                    `}
                  >
                    <Link href={`/dokumen/${doc.id}`} className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm group-hover:text-yellow-300 transition-colors truncate">
                        {doc.title}
                      </p>
                      <p className="text-blue-300 text-xs mt-1">
                        {doc.owner} · {doc.institution}
                      </p>
                    </Link>

                    <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                      <span
                        className={`
                          px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap
                          ${
                            doc.status === "verified"
                              ? "bg-green-500 text-white"
                              : "bg-yellow-400 text-[#1B2D5B]"
                          }
                        `}
                      >
                        {doc.status === "verified" ? "✓ Verified" : "⏳ Pending"}
                      </span>

                      <button
                        onClick={() => handleDeleteClick(doc.id)}
                        disabled={isPending || isDeleting}
                        title="Hapus dokumen"
                        aria-label={`Hapus dokumen ${doc.title}`}
                        className="
                          w-9 h-9 rounded-lg flex items-center justify-center
                          text-blue-500
                          hover:text-white hover:bg-red-600/80
                          active:scale-90 active:bg-red-700
                          disabled:opacity-40 disabled:cursor-not-allowed
                          transition-all duration-150
                          focus:outline-none focus:ring-2 focus:ring-red-400
                          text-base
                        "
                      >
                        {isDeleting ? (
                          <span className="animate-spin inline-block text-xs">⟳</span>
                        ) : (
                          "🗑"
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
