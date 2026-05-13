/**
 * Task 4 — Upload page skeleton
 * Ditampilkan otomatis oleh Next.js saat halaman upload sedang loading.
 */

export default function UploadLoading() {
  return (
    <main className="bg-[#0a1628] min-h-screen animate-pulse">
      {/* Back button skeleton */}
      <div className="px-8 pt-6">
        <div className="h-9 w-28 bg-blue-900 rounded-full" />
      </div>

      <section className="py-16 px-8">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 flex flex-col items-center gap-3">
            <div className="h-5 w-32 bg-yellow-900 rounded-full" />
            <div className="h-9 w-72 bg-blue-900 rounded-xl" />
            <div className="h-4 w-64 bg-blue-950 rounded" />
          </div>

          {/* Form skeleton */}
          <div className="bg-[#1B2D5B] rounded-2xl p-8 space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="h-3 w-28 bg-blue-800 rounded" />
                <div className="h-12 bg-[#0d1b3e] rounded-xl border border-blue-800" />
              </div>
            ))}
            <div className="h-12 bg-blue-800 rounded-xl mt-2" />
          </div>
        </div>
      </section>
    </main>
  );
}
