
import { getCurrentUser } from "@/app/lib/auth/current-user"

import { getBestSellingProducts } from "@/app/features/laporan/query/best-sell.query"
import ProdukTerlaris from "@/app/features/laporan/components/ProdukTerlaris"

export default async function LaporanOperasionalPage() {
  const user = await getCurrentUser()

  if (!user?.businessId) return null

  const bestSelling = await getBestSellingProducts(user.businessId)

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <section className="space-y-5">
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Laporan Operasional
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Pantau performa produk dan aktivitas operasional.
            </p>
          </div>

          <ProdukTerlaris products={bestSelling} />
        </section>
      </div>
    </main>
  )
}
