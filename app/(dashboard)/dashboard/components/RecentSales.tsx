
import {
  formatPrice,
  formatTime,
  getPaymentLabel,
} from "../utils/dashboard.utils"

type Sale = {
  id: string
  invoiceNumber: string
  saleDate: Date
  paymentMethod: string
  total: number
}

type Props = {
  sales: Sale[]
}

export default function RecentSales({ sales }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Aktivitas Terbaru
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Transaksi penjualan terakhir
          </p>
        </div>

        <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-600">
          Hari ini
        </span>
      </div>

      {sales.length === 0 ? (
        <div className="px-5 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-xl">
            🛒
          </div>

          <p className="mt-3 text-sm font-medium text-slate-700">
            Belum ada transaksi
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Transaksi penjualan akan muncul di sini.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {sales.map((sale) => (
            <div
              key={sale.id}
              className="flex items-center justify-between px-5 py-4 transition hover:bg-slate-50/60"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-sm">
                  🛒
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {sale.invoiceNumber}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-400">
                    {formatTime(sale.saleDate)}
                    {" · "}
                    {getPaymentLabel(sale.paymentMethod)}
                  </p>
                </div>
              </div>

              <p className="ml-4 whitespace-nowrap text-sm font-semibold text-slate-900">
                Rp {formatPrice(sale.total)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
