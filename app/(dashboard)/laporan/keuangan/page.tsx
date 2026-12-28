
import { getCurrentUser } from "@/app/lib/auth/current-user"

import { getProfitLossReport } from "@/app/features/laporan/query/laba-rugi.query"
import LaporanKeuangan from "@/app/features/laporan/components/LaporanKeuangan"

export default async function LaporanKeuanganPage() {
  const user = await getCurrentUser()

  if (!user?.businessId) return null

  const report = await getProfitLossReport(user.businessId)

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <LaporanKeuangan report={report} />
      </div>
    </main>
  )
}
