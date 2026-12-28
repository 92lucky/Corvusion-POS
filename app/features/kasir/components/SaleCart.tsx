"use client"

import type { Dispatch, SetStateAction } from "react"
import type { CartItem } from "./SaleProductSearch"

type Props = {
  cartItems: CartItem[]
  setCartItems: Dispatch<SetStateAction<CartItem[]>>
  setError: Dispatch<SetStateAction<string>>
}

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`

export default function SaleCart({
  cartItems,
  setCartItems,
  setError,
}: Props) {
  function updateQuantity(
    productId: string,
    quantity: number
  ) {
    setError("")

    setCartItems((current) =>
      current.map((item) => {
        if (item.productId !== productId) {
          return item
        }

        return {
          ...item,
          quantity: Math.min(
            Math.max(1, quantity),
            item.stock
          ),
        }
      })
    )
  }

  function removeFromCart(productId: string) {
    setCartItems((current) =>
      current.filter(
        (item) => item.productId !== productId
      )
    )

    setError("")
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">
          Keranjang
        </h3>

        <span className="text-xs text-slate-500">
          {cartItems.length} produk
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-400">
          Belum ada produk
        </div>
      ) : (
        <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
          {cartItems.map((item) => (
            <div
              key={item.productId}
              className="space-y-2 p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">
                    {item.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {formatRupiah(item.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    removeFromCart(item.productId)
                  }
                  className="text-xs font-medium text-red-500 hover:text-red-600"
                >
                  Hapus
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.quantity - 1
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    -
                  </button>

                  <input
                    type="number"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(
                        item.productId,
                        Number(e.target.value)
                      )
                    }
                    className="w-12 rounded-lg border border-slate-200 py-1 text-center text-sm"
                  />

                  <button
                    type="button"
                    disabled={item.quantity >= item.stock}
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.quantity + 1
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    +
                  </button>
                </div>

                <span className="text-sm font-semibold text-slate-900">
                  {formatRupiah(
                    item.quantity * item.price
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
