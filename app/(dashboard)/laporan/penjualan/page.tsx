
import { getCurrentUser } from "@/app/lib/auth/current-user"

import { getSalesReport } from "@/app/features/laporan/query/laporan.query"
import LaporanPenjualan from "@/app/features/laporan/components/LaporanPenjualan"

export default async function LaporanPenjualanPage() {
  const user = await getCurrentUser()

  if (!user?.businessId) return null

  const sales = await getSalesReport()

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <LaporanPenjualan sales={sales} />
      </div>
    </main>
  )
}
