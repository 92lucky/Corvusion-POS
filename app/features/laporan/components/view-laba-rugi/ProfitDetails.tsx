
type Props = {
  omzet: number
  discount: number
  netSales: number
  hpp: number
  tax: number
  grossProfit: number
}

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`
}

export default function ProfitDetails({
  omzet,
  discount,
  netSales,
  hpp,
  tax,
  grossProfit,
}: Props) {
  const rows = [
    {
      label: "Penjualan",
      value: formatRupiah(omzet),
    },
    {
      label: "Diskon",
      value: `− ${formatRupiah(discount)}`,
      negative: true,
    },
    {
      label: "Penjualan Bersih",
      value: formatRupiah(netSales),
      highlight: true,
    },
    {
      label: "Harga Pokok Penjualan (HPP)",
      value: `− ${formatRupiah(hpp)}`,
      negative: true,
    },
    {
      label: "Pajak",
      value: formatRupiah(tax),
    },
    {
      label: "Laba Kotor",
      value: formatRupiah(grossProfit),
      profit: true,
    },
  ]

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <h3 className="text-sm font-semibold text-slate-900">
          Rincian Laba Rugi
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Detail perhitungan pendapatan dan keuntungan bisnis.
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-4 px-5 py-4 sm:px-6 ${
              row.highlight
                ? "bg-slate-50/80"
                : row.profit
                  ? "bg-emerald-50/60"
                  : "bg-white"
            }`}
          >
            <span
              className={`text-sm ${
                row.highlight
                  ? "font-semibold text-slate-800"
                  : row.profit
                    ? "font-bold text-emerald-800"
                    : "text-slate-600"
              }`}
            >
              {row.label}
            </span>

            <span
              className={`shrink-0 text-sm tabular-nums ${
                row.negative
                  ? "text-rose-600"
                  : row.profit
                    ? "font-bold text-emerald-700"
                    : "font-medium text-slate-900"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-6">
        <p className="text-xs leading-relaxed text-slate-500">
          Laba kotor merupakan selisih antara penjualan bersih dan
          harga pokok penjualan (HPP), sebelum memperhitungkan
          biaya operasional lainnya.
        </p>
      </div>
    </section>
  )
}
