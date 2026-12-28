
import { Wallet } from "lucide-react"


import SectionTitle from "../shared/SectionTitle"
import LabaRugi from "./view-laba-rugi/LabaRugi"

type Props = {
  report: React.ComponentProps<typeof LabaRugi>["report"]
}

export default function LaporanKeuangan({
  report,
}: Props) {
  return (
    <section className="space-y-5">
      <SectionTitle
        title="Analisis Keuangan"
        description="Rincian pendapatan, harga pokok penjualan, dan keuntungan bisnis."
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Wallet size={19} />
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-tight text-slate-900">
                Laporan Laba Rugi
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Performa keuangan bisnis
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Financial Overview
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <LabaRugi report={report} />
        </div>
      </div>
    </section>
  )
}
