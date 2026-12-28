
import {
  ReceiptText,
  TrendingUp,
  Package,
  Wallet,
} from "lucide-react"

type Props = {
  omzet: number
  netSales: number
  hpp: number
  grossProfit: number
}

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`
}

export default function ProfitSummary({
  omzet,
  netSales,
  hpp,
  grossProfit,
}: Props) {
  const metrics = [
    {
      label: "Omzet",
      value: omzet,
      description: "Total penjualan",
      icon: ReceiptText,
      color: "emerald",
    },
    {
      label: "Harga Pokok (HPP)",
      value: hpp,
      description: "Biaya pokok barang",
      icon: Package,
      color: "blue",
    },
    {
      label: "Laba Kotor",
      value: grossProfit,
      description: "Setelah dikurangi HPP",
      icon: TrendingUp,
      color: "violet",
    },
    {
      label: "Penjualan Bersih",
      value: netSales,
      description: "Setelah potongan diskon",
      icon: Wallet,
      color: "orange",
    },
  ]

  const styles = {
    emerald: {
      icon: "bg-emerald-50 text-emerald-600",
      border: "border-emerald-100/80",
    },
    blue: {
      icon: "bg-blue-50 text-blue-600",
      border: "border-blue-100/80",
    },
    violet: {
      icon: "bg-violet-50 text-violet-600",
      border: "border-violet-100/80",
    },
    orange: {
      icon: "bg-orange-50 text-orange-600",
      border: "border-orange-100/80",
    },
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((item) => {
        const Icon = item.icon
        const style = styles[item.color as keyof typeof styles]

        return (
          <div
            key={item.label}
            className={`relative overflow-hidden rounded-2xl border ${style.border} bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
              >
                <Icon size={22} strokeWidth={2} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-600">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>

            <p className="mt-5 break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {formatRupiah(item.value)}
            </p>
          </div>
        )
      })}
    </div>
  )
}
