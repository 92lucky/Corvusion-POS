
export default function QuickSummary() {
  return (
    <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-violet-100 bg-violet-50/50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm shadow-sm">
          ✨
        </div>

        <div>
          <p className="text-sm font-semibold text-violet-800">
            Pantau toko dengan mudah
          </p>

          <p className="mt-1 text-xs leading-5 text-violet-700/70">
            Gunakan Inventory untuk mengelola stok dan Laporan untuk melihat
            detail aktivitas bisnis.
          </p>
        </div>
      </div>
    </section>
  )
}
