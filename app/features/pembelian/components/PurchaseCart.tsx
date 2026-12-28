"use client"

import type { CartItem, Product } from "./PurchaseProductSection"

type Props = {
  items: CartItem[]
  products: Product[]
  onUpdate: (
    index: number,
    field: "quantity" | "purchasePrice",
    value: number
  ) => void
  onRemove: (index: number) => void
}

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`
}

export default function PurchaseCart({
  items,
  products,
  onUpdate,
  onRemove,
}: Props) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.purchasePrice,
    0
  )

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">
          Keranjang Pembelian
        </h3>

        <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-600">
          {items.length} barang
        </span>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center">
          <p className="text-sm text-slate-500">
            Belum ada barang dalam keranjang.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => {
            const product = products.find(
              (product) => product.id === item.productId
            )

            const unit =
              product?.unitId === item.unitId
                ? product.unit
                : product?.productUnits.find(
                    (unit) => unit.unitId === item.unitId
                  )?.unit

            return (
              <div
                key={`${item.productId}-${item.unitId}`}
                className="space-y-2 rounded-lg border border-slate-200 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {product?.name || "Produk"}
                    </p>

                    <p className="text-xs text-slate-500">
                      Satuan: {unit?.name || "-"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(index)}
                    className="text-xs font-medium text-red-500 hover:text-red-700"
                  >
                    Hapus
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs text-slate-500">
                      Jumlah
                    </label>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.quantity}
                      onChange={(event) =>
                        onUpdate(
                          index,
                          "quantity",
                          Number(event.target.value)
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-violet-400"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-slate-500">
                      Harga satuan
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={item.purchasePrice}
                      onChange={(event) =>
                        onUpdate(
                          index,
                          "purchasePrice",
                          Number(event.target.value)
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-violet-400"
                    />
                  </div>
                </div>

                <div className="flex justify-between border-t border-slate-100 pt-2 text-sm">
                  <span className="text-slate-500">Subtotal</span>

                  <span className="font-semibold text-slate-900">
                    {formatRupiah(
                      item.quantity * item.purchasePrice
                    )}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="rounded-lg bg-slate-50 p-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">
            Total Pembelian
          </span>

          <span className="text-lg font-semibold text-slate-900">
            {formatRupiah(subtotal)}
          </span>
        </div>
      </div>
    </div>
  )
}
