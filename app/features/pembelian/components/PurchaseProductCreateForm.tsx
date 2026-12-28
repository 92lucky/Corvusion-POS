
"use client"

import type { Category, Unit } from "./PurchaseProductSection"

export type NewProductData = {
  name: string
  barcode: string
  categoryId: string
  unitId: string
  sellingPrice: string
  minimumStock: string
  weight: string
  expiredAt: string
  dosage: string
  volume: string
  notes: string
}

type Props = {
  categories: Category[]
  units: Unit[]
  businessType: "APOTEK" | "RETAIL" | "BANGUNAN"
  newProduct: NewProductData
  loading: boolean
  onChange: (field: keyof NewProductData, value: string) => void
  onCancel: () => void
  onSubmit: () => void
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

export default function PurchaseProductCreateForm({
  categories,
  units,
  businessType,
  newProduct,
  loading,
  onChange,
  onCancel,
  onSubmit,
}: Props) {
  return (
    <div className="space-y-3 rounded-xl border border-violet-100 bg-violet-50/40 p-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Tambah Barang Baru
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          Barang dibuat sebagai master. Stok masuk melalui pembelian.
        </p>
      </div>

      <input
        value={newProduct.name}
        onChange={(event) => onChange("name", event.target.value)}
        placeholder="Nama barang"
        className={inputClass}
      />

      <select
        value={newProduct.categoryId}
        onChange={(event) => onChange("categoryId", event.target.value)}
        className={inputClass}
      >
        <option value="">Pilih kategori</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <input
        value={newProduct.barcode}
        onChange={(event) => onChange("barcode", event.target.value)}
        placeholder="Barcode (opsional)"
        className={inputClass}
      />

      <select
        value={newProduct.unitId}
        onChange={(event) => onChange("unitId", event.target.value)}
        className={inputClass}
      >
        <option value="">Pilih satuan</option>
        {units.map((unit) => (
          <option key={unit.id} value={unit.id}>
            {unit.name}
            {unit.symbol ? ` (${unit.symbol})` : ""}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="0"
        value={newProduct.sellingPrice}
        onChange={(event) => onChange("sellingPrice", event.target.value)}
        placeholder="Harga jual"
        className={inputClass}
      />

      {businessType === "BANGUNAN" && (
        <input
          type="number"
          min="0"
          step="0.01"
          value={newProduct.weight}
          onChange={(event) => onChange("weight", event.target.value)}
          placeholder="Berat"
          className={inputClass}
        />
      )}

      {businessType === "APOTEK" && (
        <>
          <input
            type="date"
            value={newProduct.expiredAt}
            onChange={(event) => onChange("expiredAt", event.target.value)}
            className={inputClass}
          />

          <input
            value={newProduct.dosage}
            onChange={(event) => onChange("dosage", event.target.value)}
            placeholder="Dosis"
            className={inputClass}
          />

          <input
            type="number"
            min="0"
            step="0.01"
            value={newProduct.volume}
            onChange={(event) => onChange("volume", event.target.value)}
            placeholder="Volume"
            className={inputClass}
          />
        </>
      )}

      <textarea
        value={newProduct.notes}
        onChange={(event) => onChange("notes", event.target.value)}
        placeholder="Catatan"
        rows={2}
        className={inputClass}
      />

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Batal
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={loading}
          className="flex-1 rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white hover:bg-violet-600 disabled:opacity-50"
        >
          {loading ? "Membuat..." : "Tambah Barang"}
        </button>
      </div>
    </div>
  )
}
