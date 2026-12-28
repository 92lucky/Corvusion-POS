
import { NextResponse } from "next/server"
import * as XLSX from "xlsx"

import { getCurrentUser } from "@/app/lib/auth/current-user"
import { prisma } from "@/app/lib/prisma"

export const runtime = "nodejs"

export async function GET() {
  const start = performance.now()

  const log = (stage: string) => {
    console.log(
      `[EXPORT] ${stage}: ${(performance.now() - start).toFixed(0)} ms`
    )
  }

  try {
    const user = await getCurrentUser()
    log("AUTH")

    if (!user?.businessId) {
      return NextResponse.json(
        { message: "Akses tidak diizinkan." },
        { status: 401 }
      )
    }

    const products = await prisma.product.findMany({
      where: {
        businessId: user.businessId,
        isActive: true,
      },
      select: {
        name: true,
        barcode: true,
        purchasePrice: true,
        sellingPrice: true,
        stock: true,
        minimumStock: true,
        expiredAt: true,
        dosage: true,
        volume: true,
        weight: true,
        notes: true,
        category: { select: { name: true } },
        supplier: { select: { name: true } },
        unit: { select: { name: true, symbol: true } },
      },
      orderBy: { name: "asc" },
    })

    log(`DATABASE (${products.length} produk)`)

    if (!products.length) {
      return NextResponse.json(
        { message: "Belum ada data barang untuk diexport." },
        { status: 404 }
      )
    }

    const rows = products.map((product) => ({
      Nama: product.name,
      Barcode: product.barcode ?? "",
      Kategori: product.category?.name ?? "",
      Supplier: product.supplier?.name ?? "",
      Satuan: product.unit?.name ?? "",
      Simbol: product.unit?.symbol ?? "",
      "Harga Modal": Number(product.purchasePrice),
      "Harga Jual": Number(product.sellingPrice),
      Stok: product.stock,
      "Minimum Stok": product.minimumStock,
      "Tanggal Expired": product.expiredAt
        ? product.expiredAt.toISOString().split("T")[0]
        : "",
      Dosis: product.dosage ?? "",
      Volume: product.volume != null ? Number(product.volume) : "",
      Berat: product.weight != null ? Number(product.weight) : "",
      Catatan: product.notes ?? "",
    }))

    log("MAPPING")

    const worksheet = XLSX.utils.json_to_sheet(rows)
    worksheet["!cols"] = [
      { wch: 25 }, { wch: 18 }, { wch: 18 },
      { wch: 20 }, { wch: 12 }, { wch: 10 },
      { wch: 16 }, { wch: 16 }, { wch: 10 },
      { wch: 15 }, { wch: 16 }, { wch: 15 },
      { wch: 12 }, { wch: 12 }, { wch: 30 },
    ]

    worksheet["!autofilter"] = {
      ref: `A1:O${rows.length + 1}`,
    }

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Barang")

    log("WORKSHEET")

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    })

    log(`XLSX GENERATE (${buffer.length} bytes)`)

    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition":
          'attachment; filename="Data-Barang.xlsx"',
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    log("ERROR")
    console.error("Export inventory error:", error)

    return NextResponse.json(
      { message: "Gagal mengexport data barang." },
      { status: 500 }
    )
  }
}
