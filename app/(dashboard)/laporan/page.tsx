
import { getCurrentUser } from "@/app/lib/auth/current-user"

import LaporanHeader from "@/app/features/laporan/components/LaporanHeader"
import LaporanSummary from "@/app/features/laporan/components/LaporanSummary"

import { getSalesReport } from "@/app/features/laporan/query/laporan.query"
import { getPurchaseReport } from "@/app/features/laporan/query/purchase.query"
import { getProfitLossReport } from "@/app/features/laporan/query/laba-rugi.query"

import { formatRupiah } from "@/app/features/laporan/utils/laporan.utils"

export default async function LaporanPage() {
  const user = await getCurrentUser()

  if (!user?.businessId) return null

  const [sales, purchases, profitLoss] = await Promise.all([
    getSalesReport(),
    getPurchaseReport(user.businessId),
    getProfitLossReport(user.businessId),
  ])

  const completedSales = sales.filter(
    (sale) => sale.status === "COMPLETED"
  )

  const totalTransactions = completedSales.length

  const totalItemsSold = completedSales.reduce(
    (total, sale) =>
      total +
      sale.items.reduce((sum, item) => sum + item.quantity, 0),
    0
  )

  const totalPurchase = purchases.reduce(
    (total, purchase) => total + Number(purchase.total),
    0
  )

  const chartData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    date.setHours(0, 0, 0, 0)

    const nextDate = new Date(date)
    nextDate.setDate(nextDate.getDate() + 1)

    const dailySales = completedSales.filter((sale) => {
      const saleDate = new Date(sale.saleDate)
      return saleDate >= date && saleDate < nextDate
    })

    const dailyPurchases = purchases.filter((purchase) => {
      const purchaseDate = new Date(purchase.purchaseDate)
      return purchaseDate >= date && purchaseDate < nextDate
    })

    const netSales = dailySales.reduce(
      (sum, sale) =>
        sum + Number(sale.subtotal) - Number(sale.discount ?? 0),
      0
    )

    const hpp = dailySales.reduce(
      (sum, sale) =>
        sum +
        sale.items.reduce(
          (itemSum, item) =>
            itemSum +
            Number(item.product.purchasePrice) * Number(item.quantity),
          0
        ),
      0
    )

    return {
      date: date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
      }),
      netSales,
      grossProfit: netSales - hpp,
      purchase: dailyPurchases.reduce(
        (sum, purchase) => sum + Number(purchase.total),
        0
      ),
      transactions: dailySales.length,
    }
  })

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1500px] space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <LaporanHeader />

        <LaporanSummary
          netSales={formatRupiah(profitLoss.netSales)}
          totalPurchase={formatRupiah(totalPurchase)}
          grossProfit={formatRupiah(profitLoss.grossProfit)}
          totalTransactions={totalTransactions.toLocaleString("id-ID")}
          totalItemsSold={totalItemsSold.toLocaleString("id-ID")}
          chartData={chartData}
        />
      </div>
    </main>
  )
}
