
"use server"

import * as XLSX from "xlsx"
import { getCurrentUser } from "@/app/lib/auth/current-user"
import { prisma } from "@/app/lib/prisma"

const aliases: Record<string, string[]> = {
  Nama: ["nama", "nama produk", "nama barang", "produk", "barang", "product", "item"],
  Barcode: ["barcode", "kode", "kode barang", "sku"],
  Kategori: ["kategori", "category", "jenis"],
  Supplier: ["supplier", "pemasok", "vendor"],
  Satuan: ["satuan", "unit"],
  Simbol: ["simbol", "symbol"],
  "Harga Modal": ["harga modal", "harga beli", "harga pembelian", "modal", "buy price", "purchase price"],
  "Harga Jual": ["harga jual", "harga penjualan", "jual", "selling price", "sale price"],
  Stok: ["stok", "stock", "jumlah", "qty", "quantity"],
  "Minimum Stok": ["minimum stok", "stok minimum", "min stok", "minimum stock", "min stock"],
  "Tanggal Expired": ["tanggal expired", "expired", "expired at", "tanggal kadaluarsa", "kadaluarsa"],
  Dosis: ["dosis", "dosage"],
  Volume: ["volume"],
  Berat: ["berat", "weight"],
  Catatan: ["catatan", "notes", "keterangan"],
}

type ImportRow = {
  name: string
  barcode: string | null
  categoryId: string | null
  supplierId: string | null
  unitId: string | null
  purchasePrice: number
  sellingPrice: number
  stock: number
  minimumStock: number
  expiredAt: Date | null
  dosage: string | null
  volume: string | null
  weight: number | null
  notes: string | null
}

function normalize(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
}

function resolveHeader(value: unknown) {
  const header = normalize(value)

  for (const [field, names] of Object.entries(aliases)) {
    if (names.some((name) => normalize(name) === header)) {
      return field
    }
  }

  return null
}

function text(value: unknown) {
  return String(value ?? "").trim()
}

function number(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0
  }

  const cleaned = String(value ?? "")
    .replace(/[^\d,.-]/g, "")
    .replace(/\.(?=\d{3}(?:\D|$))/g, "")
    .replace(",", ".")

  const parsed = Number(cleaned)

  return Number.isFinite(parsed) ? parsed : 0
}

function dateValue(value: unknown): Date | null {
  if (!value) return null

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }

  if (typeof value === "number") {
    const parsed = XLSX.SSF.parse_date_code(value)

    if (!parsed) return null

    return new Date(Date.UTC(parsed.y, parsed.m - 1, parsed.d))
  }

  const date = new Date(String(value))

  return Number.isNaN(date.getTime()) ? null : date
}

function uniqueNames(values: string[]) {
  return [
    ...new Map(
      values
        .filter(Boolean)
        .map((value) => [normalize(value), value])
    ).values(),
  ]
}

function chunks<T>(items: T[], size: number): T[][] {
  const result: T[][] = []

  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size))
  }

  return result
}

export async function importInventory(formData: FormData) {
  const user = await getCurrentUser()

  if (!user?.businessId) {
    throw new Error("Business tidak ditemukan")
  }

  const file = formData.get("file")

  if (!(file instanceof File) || file.size === 0) {
    throw new Error("File Excel tidak ditemukan atau kosong")
  }

  if (!file.name.toLowerCase().endsWith(".xlsx")) {
    throw new Error("File harus berformat .xlsx")
  }

  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Ukuran file maksimal 10 MB.")
  }

  // 1. Baca Excel
  const workbook = XLSX.read(
    new Uint8Array(await file.arrayBuffer()),
    {
      type: "array",
      cellDates: true,
    }
  )

  const sheetName = workbook.SheetNames[0]

  if (!sheetName) {
    throw new Error("Sheet Excel tidak ditemukan")
  }

  const worksheet = workbook.Sheets[sheetName]

  if (!worksheet) {
    throw new Error("Data worksheet tidak ditemukan")
  }

  const rows = XLSX.utils.sheet_to_json<unknown[]>(
    worksheet,
    {
      header: 1,
      defval: null,
      raw: true,
    }
  )

  if (rows.length < 2) {
    throw new Error("File Excel tidak memiliki data produk")
  }

  // 2. Identifikasi header
  const headers: Record<number, string> = {}

  rows[0].forEach((value, index) => {
    const field = resolveHeader(value)

    if (field) headers[index] = field
  })

  if (!Object.values(headers).includes("Nama")) {
    throw new Error("Kolom Nama produk tidak ditemukan.")
  }

  // 3. Baca baris produk
  const importedRows: Record<string, unknown>[] = []
  let skipped = 0

  for (let i = 1; i < rows.length; i++) {
    const values: Record<string, unknown> = {}

    for (const [index, field] of Object.entries(headers)) {
      values[field] = rows[i][Number(index)]
    }

    if (!text(values["Nama"])) {
      skipped++
      continue
    }

    importedRows.push(values)
  }

  if (!importedRows.length) {
    throw new Error("Tidak ada produk valid untuk diimport.")
  }

  const businessId = user.businessId

  // 4. Kumpulkan referensi unik
  const categoryNames = uniqueNames(
    importedRows.map((row) => text(row["Kategori"]))
  )

  const supplierNames = uniqueNames(
    importedRows.map((row) => text(row["Supplier"]))
  )

  const unitNames = uniqueNames(
    importedRows.map((row) => text(row["Satuan"]))
  )

  // 5. Ambil referensi yang sudah ada
  const [categories, suppliers, units] = await Promise.all([
    prisma.category.findMany({
      where: { businessId },
      select: { id: true, name: true },
    }),
    prisma.supplier.findMany({
      where: { businessId },
      select: { id: true, name: true },
    }),
    prisma.unit.findMany({
      where: { businessId },
      select: { id: true, name: true },
    }),
  ])

  const categoryMap = new Map(
    categories.map((item) => [normalize(item.name), item.id])
  )

  const supplierMap = new Map(
    suppliers.map((item) => [normalize(item.name), item.id])
  )

  const unitMap = new Map(
    units.map((item) => [normalize(item.name), item.id])
  )

  // 6. Identifikasi referensi baru
  const newCategories = categoryNames.filter(
    (name) => !categoryMap.has(normalize(name))
  )

  const newSuppliers = supplierNames.filter(
    (name) => !supplierMap.has(normalize(name))
  )

  const newUnits = unitNames.filter(
    (name) => !unitMap.has(normalize(name))
  )

  // 7. Buat referensi baru tanpa transaksi panjang
  const unitSymbols = new Map(
    importedRows.map((row) => [
      normalize(row["Satuan"]),
      text(row["Simbol"]) || null,
    ])
  )

  await Promise.all([
    newCategories.length > 0
      ? prisma.category.createMany({
          data: newCategories.map((name) => ({
            businessId,
            name,
          })),
          skipDuplicates: true,
        })
      : Promise.resolve(),

    newSuppliers.length > 0
      ? prisma.supplier.createMany({
          data: newSuppliers.map((name) => ({
            businessId,
            name,
          })),
        })
      : Promise.resolve(),

    newUnits.length > 0
      ? prisma.unit.createMany({
          data: newUnits.map((name) => ({
            businessId,
            name,
            symbol: unitSymbols.get(normalize(name)) ?? null,
          })),
          skipDuplicates: true,
        })
      : Promise.resolve(),
  ])

  // 8. Ambil ulang referensi untuk mendapatkan ID
  const [allCategories, allSuppliers, allUnits] = await Promise.all([
    prisma.category.findMany({
      where: { businessId },
      select: { id: true, name: true },
    }),
    prisma.supplier.findMany({
      where: { businessId },
      select: { id: true, name: true },
    }),
    prisma.unit.findMany({
      where: { businessId },
      select: { id: true, name: true },
    }),
  ])

  const categoryIds = new Map(
    allCategories.map((item) => [normalize(item.name), item.id])
  )

  const supplierIds = new Map(
    allSuppliers.map((item) => [normalize(item.name), item.id])
  )

  const unitIds = new Map(
    allUnits.map((item) => [normalize(item.name), item.id])
  )

  // 9. Ambil produk aktif sekaligus
  const existingProducts = await prisma.product.findMany({
    where: {
      businessId,
      isActive: true,
    },
    select: {
      id: true,
      name: true,
      barcode: true,
    },
  })

  const barcodeMap = new Map<string, string>()
  const nameMap = new Map<string, string>()

  for (const product of existingProducts) {
    if (product.barcode) {
      barcodeMap.set(product.barcode, product.id)
    }

    nameMap.set(normalize(product.name), product.id)
  }

  // 10. Siapkan data update dan create
  const createMap = new Map<string, ImportRow>()
  const updateMap = new Map<string, ImportRow>()

  for (const row of importedRows) {
    const name = text(row["Nama"])
    const barcode = text(row["Barcode"])

    const existingId = barcode
      ? barcodeMap.get(barcode)
      : nameMap.get(normalize(name))

    const data: ImportRow = {
      name,
      barcode: barcode || null,

      categoryId:
        categoryIds.get(normalize(row["Kategori"])) ?? null,

      supplierId:
        supplierIds.get(normalize(row["Supplier"])) ?? null,

      unitId:
        unitIds.get(normalize(row["Satuan"])) ?? null,

      purchasePrice: number(row["Harga Modal"]),
      sellingPrice: number(row["Harga Jual"]),

      stock: Math.max(0, Math.trunc(number(row["Stok"]))),

      minimumStock: Math.max(
        0,
        Math.trunc(number(row["Minimum Stok"]))
      ),

      expiredAt: dateValue(row["Tanggal Expired"]),
      dosage: text(row["Dosis"]) || null,
      volume: text(row["Volume"]) || null,

      weight:
        row["Berat"] != null && text(row["Berat"]) !== ""
          ? number(row["Berat"])
          : null,

      notes: text(row["Catatan"]) || null,
    }

    if (existingId) {
      updateMap.set(existingId, data)
    } else {
      const key = barcode
        ? `barcode:${barcode}`
        : `name:${normalize(name)}`

      createMap.set(key, data)
    }
  }

  const updates = [...updateMap.entries()]
  const creates = [...createMap.values()]

  // 11. Update produk per 20 data secara paralel
  for (const batch of chunks(updates, 20)) {
    await Promise.all(
      batch.map(([id, data]) =>
        prisma.product.update({
          where: { id },
          data,
        })
      )
    )
  }

  // 12. Insert produk baru per 500 data
  for (const batch of chunks(creates, 500)) {
    await prisma.product.createMany({
      data: batch.map((data) => ({
        businessId,
        ...data,
      })),
    })
  }

  return {
    created: creates.length,
    updated: updates.length,
    skipped,
    total: creates.length + updates.length + skipped,
  }
}
