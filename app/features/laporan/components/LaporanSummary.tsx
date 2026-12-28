
"use client"

import {
  TrendingUp,
  ShoppingBag,
  Wallet,
  ReceiptText,
} from "lucide-react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"

type ChartItem = {
  date: string
  netSales: number
  grossProfit: number
  purchase: number
  transactions: number
}

type Props = {
  netSales: string
  totalPurchase: string
  grossProfit: string
  totalTransactions: string
  totalItemsSold: string
  chartData: ChartItem[]
}

function SummaryItem({
  label,
  description,
  value,
  icon: Icon,
  color,
}: {
  label: string
  description: string
  value: string
  icon: typeof Wallet
  color: "emerald" | "violet" | "amber"
}) {
  const colors = {
    emerald: "text-emerald-600 bg-emerald-50",
    violet: "text-violet-600 bg-violet-50",
    amber: "text-amber-600 bg-amber-50",
  }

  return (
    <div className="py-4">
      <div className="flex items-center gap-2">
        <span className={`flex size-8 items-center justify-center rounded-lg ${colors[color]}`}>
          <Icon size={17} />
        </span>
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
      </div>

      <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

export default function LaporanSummary({
  netSales,
  totalPurchase,
  grossProfit,
  totalTransactions,
  totalItemsSold,
  chartData,
}: Props) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Ringkasan Keuangan
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Ikhtisar performa bisnis secara keseluruhan.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Penjualan Bersih */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <TrendingUp size={17} className="text-emerald-600" />
            <p className="text-sm font-medium text-muted-foreground">
              Penjualan Bersih
            </p>
          </div>

          <p className="mt-2 break-words text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {netSales}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Total pendapatan setelah diskon
          </p>

          <div className="mt-6 h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 4"
                  stroke="currentColor"
                  opacity={0.12}
                />

                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                  tickMargin={10}
                  stroke="currentColor"
                />

                <Tooltip
                  formatter={(value) =>
                    `Rp ${Number(value).toLocaleString("id-ID")}`
                  }
                />

                <Line
                  type="monotone"
                  dataKey="netSales"
                  stroke="#059669"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ringkasan lainnya */}
        <div className="grid grid-cols-2 divide-x divide-y divide-border border-y border-border">
          <div className="pr-4">
            <SummaryItem
              label="Laba Kotor"
              description="Penjualan dikurangi HPP"
              value={grossProfit}
              icon={Wallet}
              color="emerald"
            />
          </div>

          <div className="pl-4">
            <SummaryItem
              label="Total Pembelian"
              description="Pengadaan barang"
              value={totalPurchase}
              icon={ShoppingBag}
              color="violet"
            />
          </div>

          <div className="pr-4">
            <SummaryItem
              label="Transaksi"
              description="Jumlah transaksi penjualan"
              value={totalTransactions}
              icon={ReceiptText}
              color="amber"
            />
          </div>

          <div className="pl-4">
            <SummaryItem
              label="Barang Terjual"
              description="Total unit terjual"
              value={totalItemsSold}
              icon={ShoppingBag}
              color="violet"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
