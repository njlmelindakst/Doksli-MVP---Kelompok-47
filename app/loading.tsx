/**
 * Task 4 — loading.tsx
 * Next.js otomatis menampilkan file ini sebagai fallback
 * saat page.tsx (Server Component) sedang melakukan data fetching.
 * Tidak perlu import manual — cukup ada file ini di folder app/.
 */

export default function Loading() {
  return (
    <main className="font-sans animate-pulse">

      {/* Navbar skeleton */}
      <div className="bg-[#1B2D5B] px-8 py-4 flex items-center justify-between">
        <div className="h-8 w-28 bg-blue-800 rounded-lg" />
        <div className="hidden md:flex gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 w-16 bg-blue-800 rounded" />
          ))}
        </div>
      </div>

      {/* Hero skeleton */}
      <section
        className="min-h-[520px] flex flex-col justify-center px-10 md:px-20 py-20 gap-4"
        style={{ background: "linear-gradient(135deg, #0d1b3e 0%, #1b3a6b 50%, #2a4a8a 100%)" }}
      >
        <div className="h-10 w-72 bg-blue-800 rounded-xl" />
        <div className="h-10 w-56 bg-blue-800 rounded-xl" />
        <div className="h-4 w-80 bg-blue-900 rounded mt-2" />
        <div className="h-4 w-64 bg-blue-900 rounded" />
        <div className="flex gap-4 mt-4">
          <div className="h-10 w-28 bg-blue-800 rounded-full" />
          <div className="h-10 w-28 bg-blue-800 rounded-full" />
        </div>
      </section>

      {/* Document list skeleton */}
      <section className="py-16 px-8 bg-[#0D1B3E]">
        <div className="max-w-3xl mx-auto">
          <div className="h-8 w-48 bg-blue-900 rounded-lg mx-auto mb-4" />
          <div className="h-12 bg-[#1B2D5B] rounded-xl mb-6" />
          <div className="flex justify-center gap-3 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-9 w-24 bg-blue-900 rounded-full" />
            ))}
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="bg-[#1B2D5B] rounded-xl p-5 flex items-center justify-between"
                style={{ opacity: 1 - i * 0.12 }}
              >
                <div className="flex flex-col gap-2 flex-1">
                  <div className="h-4 w-48 bg-blue-800 rounded" />
                  <div className="h-3 w-36 bg-blue-900 rounded" />
                </div>
                <div className="h-6 w-20 bg-blue-800 rounded-full ml-4" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
