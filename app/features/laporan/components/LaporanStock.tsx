
"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Product = {
  id: string
  name: string
  stock: number
  minimumStock: number
  sellingPrice: unknown
  category: {
    name: string
  } | null
  unit: {
    name: string
    symbol: string | null
  } | null
}

type Props = {
  products: Product[]
}

export default function LaporanStok({ products }: Props) {
  const [filter, setFilter] = useState<"ALL" | "LOW">("ALL")

  const lowStockCount = useMemo(
    () =>
      products.filter(
        (product) => product.stock <= product.minimumStock
      ).length,
    [products]
  )

  const filteredProducts = useMemo(() => {
    if (filter === "LOW") {
      return products.filter(
        (product) => product.stock <= product.minimumStock
      )
    }

    return products
  }, [products, filter])

  const totalStock = useMemo(
    () =>
      products.reduce(
        (total, product) => total + product.stock,
        0
      ),
    [products]
  )

  return (
    <div className="min-w-0 space-y-5">
      <div className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-4">
        <div className="pr-3">
          <p className="text-xs text-slate-500">Total Barang</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-slate-900">
            {products.length.toLocaleString("id-ID")}
          </p>
        </div>

        <div className="px-3">
          <p className="text-xs text-slate-500">Total Stok</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-slate-900">
            {totalStock.toLocaleString("id-ID")}
          </p>
        </div>

        <div className="pl-3">
          <p className="text-xs text-slate-500">Stok Menipis</p>
          <p
            className={`mt-1 text-xl font-semibold tabular-nums ${
              lowStockCount > 0
                ? "text-amber-600"
                : "text-slate-900"
            }`}
          >
            {lowStockCount.toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Daftar Persediaan
          </h4>
          <p className="mt-1 text-xs text-slate-500">
            {filteredProducts.length.toLocaleString("id-ID")} produk ditampilkan
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <Button
            type="button"
            variant={filter === "ALL" ? "default" : "ghost"}
            size="sm"
            className={`h-7 px-3 text-xs ${
              filter === "ALL"
                ? "bg-white text-slate-900 shadow-sm hover:bg-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
            onClick={() => setFilter("ALL")}
          >
            Semua
          </Button>

          <Button
            type="button"
            variant={filter === "LOW" ? "default" : "ghost"}
            size="sm"
            className={`h-7 gap-1.5 px-3 text-xs ${
              filter === "LOW"
                ? "bg-white text-slate-900 shadow-sm hover:bg-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
            onClick={() => setFilter("LOW")}
          >
            Stok Menipis
            {lowStockCount > 0 && (
              <Badge
                variant="secondary"
                className="h-4 min-w-4 rounded px-1 text-[10px]"
              >
                {lowStockCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <Table className="min-w-[650px]">
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead className="h-10 px-4 text-xs font-medium text-slate-500">
                  Barang
                </TableHead>

                <TableHead className="h-10 px-3 text-xs font-medium text-slate-500">
                  Kategori
                </TableHead>

                <TableHead className="h-10 px-3 text-right text-xs font-medium text-slate-500">
                  Stok
                </TableHead>

                <TableHead className="h-10 px-3 text-right text-xs font-medium text-slate-500">
                  Minimum
                </TableHead>

                <TableHead className="h-10 px-4 text-right text-xs font-medium text-slate-500">
                  Harga Jual
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredProducts.map((product) => {
                const isLow =
                  product.stock <= product.minimumStock

                const unit =
                  product.unit?.symbol ??
                  product.unit?.name ??
                  ""

                return (
                  <TableRow
                    key={product.id}
                    className="hover:bg-slate-50/70"
                  >
                    <TableCell className="max-w-[180px] truncate px-4 py-3 text-xs font-medium text-slate-800">
                      {product.name}
                    </TableCell>

                    <TableCell className="px-3 py-3 text-xs text-slate-500">
                      {product.category?.name ?? "-"}
                    </TableCell>

                    <TableCell className="whitespace-nowrap px-3 py-3 text-right text-xs">
                      <span
                        className={
                          isLow
                            ? "font-semibold text-amber-600"
                            : "font-medium text-slate-800"
                        }
                      >
                        {product.stock.toLocaleString("id-ID")}
                      </span>{" "}
                      <span className="text-slate-400">
                        {unit}
                      </span>
                    </TableCell>

                    <TableCell className="whitespace-nowrap px-3 py-3 text-right text-xs text-slate-500">
                      {product.minimumStock.toLocaleString("id-ID")}
                    </TableCell>

                    <TableCell className="whitespace-nowrap px-4 py-3 text-right text-xs font-medium text-slate-700">
                      Rp {Number(product.sellingPrice).toLocaleString("id-ID")}
                    </TableCell>
                  </TableRow>
                )
              })}

              {filteredProducts.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-20 text-center text-xs text-slate-500"
                  >
                    Tidak ada data stok.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
