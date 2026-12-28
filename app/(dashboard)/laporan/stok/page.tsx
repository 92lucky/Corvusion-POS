
import { getCurrentUser } from "@/app/lib/auth/current-user"

import { getStockReport } from "@/app/features/laporan/query/stock-report.query"
import LaporanOperasional from "@/app/features/laporan/components/LaporanOperasional"
import { getBestSellingProducts } from "@/app/features/laporan/query/best-sell.query"

export default async function LaporanStokPage() {
  const user = await getCurrentUser()

  if (!user?.businessId) return null

  const [products, bestSelling] = await Promise.all([
    getStockReport(user.businessId),
    getBestSellingProducts(user.businessId),
  ])

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <LaporanOperasional
          products={products}
          bestSelling={bestSelling}
        />
      </div>
    </main>
  )
}
