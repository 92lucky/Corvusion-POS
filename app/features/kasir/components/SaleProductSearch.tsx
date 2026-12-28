"use client"

import type { Dispatch, SetStateAction } from "react"

export type Product = {
  id: string
  name: string
  stock: number
  sellingPrice: number
}

export type CartItem = {
  productId: string
  name: string
  quantity: number
  price: number
  stock: number
}

type Props = {
  products: Product[]
  productSearch: string
  setProductSearch: Dispatch<SetStateAction<string>>
  showProducts: boolean
  setShowProducts: Dispatch<SetStateAction<boolean>>
  cartItems: CartItem[]
  setCartItems: Dispatch<SetStateAction<CartItem[]>>
  setError: Dispatch<SetStateAction<string>>
}

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`

export default function SaleProductSearch({
  products,
  productSearch,
  setProductSearch,
  showProducts,
  setShowProducts,
  cartItems,
  setCartItems,
  setError,
}: Props) {
  const filteredProducts = products.filter((item) =>
    item.name
      .toLowerCase()
      .includes(productSearch.toLowerCase())
  )

  function addToCart(product: Product) {
    setError("")

    if (product.stock < 1) {
      setError("Stok produk habis")
      return
    }

    const existingItem = cartItems.find(
      (item) => item.productId === product.id
    )

    if (
      existingItem &&
      existingItem.quantity >= product.stock
    ) {
      setError(`Stok ${product.name} tidak mencukupi`)
      return
    }

    if (existingItem) {
      setCartItems((current) =>
        current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCartItems((current) => [
        ...current,
        {
          productId: product.id,
          name: product.name,
          quantity: 1,
          price: product.sellingPrice,
          stock: product.stock,
        },
      ])
    }

    setProductSearch("")
    setShowProducts(false)
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        Cari Produk
      </label>

      <div className="relative">
        <input
          type="text"
          value={productSearch}
          onChange={(e) => {
            setProductSearch(e.target.value)
            setShowProducts(true)
          }}
          onFocus={() => setShowProducts(true)}
          placeholder="Ketik nama barang..."
          autoComplete="off"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />

        {showProducts && productSearch && (
          <div className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 p-3 last:border-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {item.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      Stok {item.stock} ·{" "}
                      {formatRupiah(item.sellingPrice)}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={item.stock < 1}
                    onClick={() => addToCart(item)}
                    className="shrink-0 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-600 hover:bg-violet-100 disabled:opacity-40"
                  >
                    Tambah
                  </button>
                </div>
              ))
            ) : (
              <p className="p-3 text-sm text-slate-500">
                Barang tidak ditemukan
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
