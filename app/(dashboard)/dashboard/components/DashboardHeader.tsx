
import SubscriptionCountdown from "./SubscriptionCountdown"

type Props = {
  endDate: Date | null
}

export default function DashboardHeader({ endDate }: Props) {
  return (
    <div className="mb-7">
      <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
        <span>Home</span>
        <span>/</span>
        <span className="text-slate-600">Dashboard</span>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Dashboard
      </h1>

      <p className="mt-1 text-sm text-slate-500">
        Ringkasan aktivitas toko hari ini.
      </p>

      {endDate && (
        <div className="mt-5">
          <SubscriptionCountdown endDate={endDate.toISOString()} />
        </div>
      )}
    </div>
  )
}
