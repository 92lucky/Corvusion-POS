
import { getCurrentUser } from "@/app/lib/auth/current-user"

import { getPurchaseReport } from "@/app/features/laporan/query/purchase.query"
import LaporanPembelian from "@/app/features/laporan/components/LaporanPembelian"

export default async function LaporanPembelianPage() {
  const user = await getCurrentUser()

  if (!user?.businessId) return null

  const purchases = await getPurchaseReport(user.businessId)

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <LaporanPembelian purchases={purchases} />
      </div>
    </main>
  )
}
