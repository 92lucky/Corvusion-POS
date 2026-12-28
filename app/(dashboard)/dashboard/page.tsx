
import DashboardHeader from "./components/DashboardHeader"
import DashboardStats from "./components/DashboardStats"
import RecentSales from "./components/RecentSales"
import LowStockProducts from "./components/LowStockProducts"
import QuickSummary from "./components/QuickSummary"
import { getDashboardPageData } from "./queries/dashboard-query"

export default async function DashboardPage() {
  const data = await getDashboardPageData()

  return (
    <main className="min-h-screen bg-slate-50/60 p-5 sm:p-6 lg:p-8">
      <DashboardHeader endDate={data.endDate ?? null} />

      <div className="mb-5 -mt-3">
        <span className="inline-flex items-center rounded-md bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {data.role}
        </span>
      </div>

      <DashboardStats
        todaySales={data.todaySales}
        todayTransactions={data.todayTransactions}
        totalProducts={data.totalProducts}
        lowStockCount={data.lowStockProducts.length}
      />

      <section className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <RecentSales sales={data.recentSales} />

        <LowStockProducts products={data.lowStockProducts} />
      </section>

      <QuickSummary />
    </main>
  )
}
