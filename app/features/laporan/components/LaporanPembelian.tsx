
"use client"

import { useMemo, useState } from "react"

import {
  CalendarDays,
  RotateCcw,
  ShoppingCart,
  ReceiptText,
  Building2,
  Banknote,
  QrCode,
  Landmark,
} from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { exportToExcel } from "@/app/lib/export/excel"
import ExportButton from "@/app/components/shared/ExportButton"

type Purchase = {
  id: string
  invoiceNumber: string
  purchaseDate: Date
  total: unknown
  paymentMethod: string
  status: string
  supplier: {
    name: string
  } | null
}

type Props = {
  purchases: Purchase[]
}

function formatRupiah(value: unknown) {
  return `Rp ${Number(value).toLocaleString("id-ID")}`
}

function formatDate(value: Date) {
  const date = new Date(value)

  return {
    date: date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }
}

function paymentLabel(method: string) {
  switch (method) {
    case "CASH":
      return "Tunai"
    case "QRIS":
      return "QRIS"
    case "TRANSFER":
      return "Transfer"
    default:
      return method
  }
}

function statusLabel(status: string) {
  switch (status) {
    case "COMPLETED":
      return "Selesai"
    case "PENDING":
      return "Pending"
    case "CANCELLED":
      return "Dibatalkan"
    default:
      return status
  }
}

function getStatusClass(status: string) {
  switch (status) {
    case "COMPLETED":
      return "bg-emerald-50 text-emerald-700"
    case "PENDING":
      return "bg-amber-50 text-amber-700"
    case "CANCELLED":
      return "bg-red-50 text-red-700"
    default:
      return "bg-muted text-muted-foreground"
  }
}

function PaymentIcon({ method }: { method: string }) {
  if (method === "QRIS") return <QrCode className="size-3.5" />
  if (method === "TRANSFER") return <Landmark className="size-3.5" />
  return <Banknote className="size-3.5" />
}

export default function LaporanPembelian({ purchases }: Props) {
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredPurchases = useMemo(() => {
    return purchases.filter((purchase) => {
      const date = new Date(purchase.purchaseDate)

      if (startDate) {
        const start = new Date(`${startDate}T00:00:00`)
        if (date < start) return false
      }

      if (endDate) {
        const end = new Date(`${endDate}T23:59:59.999`)
        if (date > end) return false
      }

      return true
    })
  }, [purchases, startDate, endDate])

  const totalPurchase = filteredPurchases.reduce(
    (sum, purchase) => sum + Number(purchase.total),
    0
  )

  function handleExport() {
    exportToExcel(
      "laporan-pembelian.xlsx",
      filteredPurchases.map((purchase) => ({
        Invoice: purchase.invoiceNumber,
        Tanggal: new Date(purchase.purchaseDate).toLocaleString("id-ID"),
        Supplier: purchase.supplier?.name ?? "-",
        Pembayaran: paymentLabel(purchase.paymentMethod),
        Status: statusLabel(purchase.status),
        Total: Number(purchase.total),
      }))
    )
  }

  return (
    <section className="space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-violet-600" />
          <span className="text-xs font-semibold uppercase tracking-wider text-violet-600">
            Laporan transaksi
          </span>
        </div>

        <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          Pembelian
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Riwayat transaksi pembelian dari supplier.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 divide-x divide-border border-y border-border">
        <div className="py-4 pr-4">
          <p className="text-sm text-muted-foreground">
            Total Pembelian
          </p>

          <p className="mt-2 break-words text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {formatRupiah(totalPurchase)}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Nilai pembelian periode terpilih
          </p>
        </div>

        <div className="py-4 pl-4">
          <p className="text-sm text-muted-foreground">
            Total Transaksi
          </p>

          <p className="mt-2 text-2xl font-semibold tracking-tight text-violet-600">
            {filteredPurchases.length.toLocaleString("id-ID")}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Transaksi pembelian
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-border p-4 lg:flex-row lg:items-end">
        <div className="flex-1 space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            Dari tanggal
          </label>

          <div className="relative">
            <CalendarDays className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="h-10 pl-10"
            />
          </div>
        </div>

        <div className="flex-1 space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            Sampai tanggal
          </label>

          <div className="relative">
            <CalendarDays className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="h-10 pl-10"
            />
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="h-10 gap-2"
          disabled={!startDate && !endDate}
          onClick={() => {
            setStartDate("")
            setEndDate("")
          }}
        >
          <RotateCcw className="size-3.5" />
          Reset
        </Button>

        <ExportButton onClick={handleExport} />
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-border md:block">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Daftar Pembelian
            </h3>

            <p className="mt-0.5 text-xs text-muted-foreground">
              Detail transaksi pembelian
            </p>
          </div>

          <Badge variant="secondary" className="shrink-0 font-medium">
            {filteredPurchases.length} transaksi
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Transaksi</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Pembayaran</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredPurchases.map((purchase) => {
                const date = formatDate(purchase.purchaseDate)
                const supplier = purchase.supplier?.name ?? "-"

                return (
                  <TableRow key={purchase.id}>
                    <TableCell>
                      <span className="font-medium text-foreground">
                        {purchase.invoiceNumber}
                      </span>
                    </TableCell>

                    <TableCell>
                      <p className="whitespace-nowrap text-sm">
                        {date.date}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {date.time}
                      </p>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-600">
                          {supplier === "-" ? (
                            <Building2 className="size-3.5" />
                          ) : (
                            <span className="text-xs font-semibold">
                              {supplier.charAt(0).toUpperCase()}
                            </span>
                          )}
                        </span>

                        <span className="max-w-48 truncate text-sm">
                          {supplier}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="inline-flex items-center gap-1.5 text-sm">
                        <PaymentIcon method={purchase.paymentMethod} />
                        {paymentLabel(purchase.paymentMethod)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={getStatusClass(purchase.status)}
                      >
                        {statusLabel(purchase.status)}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right font-semibold tabular-nums">
                      {formatRupiah(purchase.total)}
                    </TableCell>
                  </TableRow>
                )
              })}

              {filteredPurchases.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center">
                    <ReceiptText className="mx-auto size-6 text-muted-foreground" />

                    <p className="mt-2 text-sm font-medium">
                      Tidak ada pembelian
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Tidak ditemukan transaksi pada periode ini.
                    </p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Menampilkan {filteredPurchases.length} transaksi pembelian
          </p>
        </div>
      </div>

      {/* Mobile */}
      <div className="space-y-3 md:hidden">
        <div className="flex items-center justify-between px-1">
          <div>
            <h3 className="font-semibold">Daftar Pembelian</h3>
            <p className="text-xs text-muted-foreground">
              Riwayat transaksi
            </p>
          </div>

          <Badge variant="secondary">
            {filteredPurchases.length} transaksi
          </Badge>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border">
          {filteredPurchases.map((purchase) => {
            const date = formatDate(purchase.purchaseDate)
            const supplier = purchase.supplier?.name ?? "-"

            return (
              <div key={purchase.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {purchase.invoiceNumber}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {date.date} · {date.time}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-semibold tabular-nums">
                    {formatRupiah(purchase.total)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Building2 className="size-4 text-muted-foreground" />
                  <span className="truncate text-sm">{supplier}</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <PaymentIcon method={purchase.paymentMethod} />
                    {paymentLabel(purchase.paymentMethod)}
                  </span>

                  <Badge
                    variant="secondary"
                    className={getStatusClass(purchase.status)}
                  >
                    {statusLabel(purchase.status)}
                  </Badge>
                </div>
              </div>
            )
          })}

          {filteredPurchases.length === 0 && (
            <div className="px-4 py-10 text-center">
              <ReceiptText className="mx-auto size-6 text-muted-foreground" />

              <p className="mt-2 text-sm font-medium">
                Tidak ada pembelian
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Tidak ditemukan transaksi pada periode ini.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
