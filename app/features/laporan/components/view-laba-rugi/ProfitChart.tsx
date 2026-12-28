
"use client"

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts"

import { TrendingUp, PieChart as PieIcon } from "lucide-react"

type MonthlyData = {
  month: string
  netSales: number
  grossProfit: number
}

type Props = {
  data: MonthlyData[]
  netSales: number
  hpp: number
  grossProfit: number
}

const COLORS = ["#3b82f6", "#10b981"]

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`
}

function formatShortRupiah(value: number) {
  if (value >= 1_000_000_000) {
    return `Rp ${(value / 1_000_000_000).toFixed(1)} M`
  }

  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000).toFixed(1)} jt`
  }

  if (value >= 1_000) {
    return `Rp ${(value / 1_000).toFixed(0)} rb`
  }

  return `Rp ${value}`
}

function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number)

  return new Date(year, month - 1).toLocaleDateString("id-ID", {
    month: "short",
    year: "2-digit",
  })
}

export default function ProfitChart({
  data,
  netSales,
  hpp,
  grossProfit,
}: Props) {
  const composition = [
    {
      name: "HPP",
      value: Math.max(0, hpp),
      color: COLORS[0],
    },
    {
      name: "Laba Kotor",
      value: Math.max(0, grossProfit),
      color: COLORS[1],
    },
  ]

  const compositionTotal = composition.reduce(
    (total, item) => total + item.value,
    0
  )

  return (
    <div className="grid gap-4 xl:grid-cols-[1.8fr_1fr]">
      {/* Grafik tren */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <TrendingUp size={20} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Tren Keuangan
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Perbandingan penjualan bersih dan laba kotor per bulan.
            </p>
          </div>
        </div>

        {data.length > 0 ? (
          <>
            <div className="mb-4 flex flex-wrap gap-5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-blue-500" />
                <span className="text-xs text-slate-500">
                  Penjualan Bersih
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-500">
                  Laba Kotor
                </span>
              </div>
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={data}
                  margin={{
                    top: 10,
                    right: 12,
                    left: 8,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    stroke="#e2e8f0"
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    dy={10}
                  />

                  <YAxis
                    tickFormatter={formatShortRupiah}
                    tickLine={false}
                    axisLine={false}
                    width={75}
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                  />

                  <Tooltip
                    labelFormatter={(label: React.ReactNode) =>
                      formatMonth(String(label ?? ""))
                    }
                    formatter={(value) =>
                      formatRupiah(Number(value ?? 0))

                    }
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                      boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="netSales"
                    name="Penjualan Bersih"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="grossProfit"
                    name="Laba Kotor"
                    stroke="#10b981"
                    strokeWidth={2.8}
                    dot={{ r: 3, fill: "#10b981", strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <div className="flex h-[280px] items-center justify-center rounded-xl bg-slate-50">
            <p className="text-sm text-slate-400">
              Belum ada data transaksi untuk ditampilkan.
            </p>
          </div>
        )}
      </section>

      {/* Komposisi keuangan */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <PieIcon size={20} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Komposisi Keuangan
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Rincian penjualan bersih
            </p>
          </div>
        </div>

        {compositionTotal > 0 ? (
          <>
            <div className="relative mx-auto mt-5 h-[190px] w-full max-w-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={composition}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={85}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {composition.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>

                  <Tooltip
                  formatter={(value) =>
                    formatRupiah(Number(value ?? 0))

                  }
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-slate-900">
                  {formatShortRupiah(netSales).replace("Rp ", "")}
                </span>
                <span className="text-xs text-slate-400">
                  Penjualan Bersih
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {composition.map((item) => {
                const percentage =
                  (item.value / compositionTotal) * 100

                return (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-slate-600">
                          {item.name}
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-slate-900">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>

                    <p className="pl-4 text-xs text-slate-500">
                      {formatRupiah(item.value)}
                    </p>
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <div className="mt-5 flex h-[280px] items-center justify-center rounded-xl bg-slate-50">
            <p className="text-sm text-slate-400">
              Belum ada komposisi keuangan.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
