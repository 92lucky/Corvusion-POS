
import { formatPrice } from "../utils/dashboard.utils"

type Props = {
  todaySales: number
  todayTransactions: number
  totalProducts: number
  lowStockCount: number
}

export default function DashboardStats({
  todaySales,
  todayTransactions,
  totalProducts,
  lowStockCount,
}: Props) {
  return (
    <section className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {/* PENJUALAN */}
      <div className="rounded-xl bg-blue-50 p-5">
        <p className="text-sm font-medium text-blue-700">
          Penjualan Hari Ini
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-blue-950">
          Rp {formatPrice(todaySales)}
        </p>
        <p className="mt-2 text-xs text-blue-600">
          Total penjualan hari ini
        </p>
      </div>

      {/* TRANSAKSI */}
      <div className="rounded-xl bg-emerald-50 p-5">
        <p className="text-sm font-medium text-emerald-700">
          Transaksi Hari Ini
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-emerald-950">
          {todayTransactions}
        </p>
        <p className="mt-2 text-xs text-emerald-600">
          Transaksi selesai
        </p>
      </div>

      {/* PRODUK */}
      <div className="rounded-xl bg-violet-50 p-5">
        <p className="text-sm font-medium text-violet-700">
          Total Produk
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-violet-950">
          {totalProducts}
        </p>
        <p className="mt-2 text-xs text-violet-600">
          Produk aktif
        </p>
      </div>

      {/* STOK */}
      <div className="rounded-xl bg-amber-50 p-5">
        <p className="text-sm font-medium text-amber-700">
          Stok Perlu Cek
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-amber-950">
          {lowStockCount}
        </p>
        <p className="mt-2 text-xs text-amber-700">
          Perlu diperhatikan
        </p>
      </div>
    </section>
  )
}
