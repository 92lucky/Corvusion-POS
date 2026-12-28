
"use client"

import type { Product } from "./PurchaseProductSection"

type Props = {
  product: Product
  purchaseUnitId: string
  quantity: string
  purchasePrice: string
  onUnitChange: (value: string) => void
  onQuantityChange: (value: string) => void
  onPurchasePriceChange: (value: string) => void
  onCancel: () => void
  onAddToCart: () => void
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

export default function PurchaseProductSelection({
  product,
  purchaseUnitId,
  quantity,
  purchasePrice,
  onUnitChange,
  onQuantityChange,
  onPurchasePriceChange,
  onCancel,
  onAddToCart,
}: Props) {
  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500">Barang dipilih</p>
          <p className="font-medium text-slate-900">{product.name}</p>
          <p className="mt-1 text-xs text-slate-500">
            Stok sekarang: {product.stock}
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-medium text-slate-500 hover:text-red-600"
        >
          Batal
        </button>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600">
          Satuan Pembelian
        </label>

        <select
          value={purchaseUnitId}
          onChange={(event) => onUnitChange(event.target.value)}
          className={inputClass}
        >
          <option value="">Pilih satuan</option>

          {product.unit && (
            <option value={product.unit.id}>
              {product.unit.name} (Satuan dasar)
            </option>
          )}

          {product.productUnits.map((item) => (
            <option key={item.unitId} value={item.unitId}>
              {item.unit.name} (1 = {item.conversionFactor} satuan dasar)
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            Jumlah
          </label>

          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(event) => onQuantityChange(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            Harga per satuan
          </label>

          <input
            type="number"
            min="0"
            value={purchasePrice}
            onChange={(event) => onPurchasePriceChange(event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onAddToCart}
        className="w-full rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-600"
      >
        + Tambah ke Keranjang
      </button>
    </div>
  )
}
