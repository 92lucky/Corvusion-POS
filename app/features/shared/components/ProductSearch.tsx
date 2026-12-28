
"use client"

type Product = {
  id: string
  name: string
  stock: number
  price: number
}

type Props = {
  products: Product[]
  search: string
  onSearchChange: (value: string) => void
  onSelect: (product: Product) => void
  placeholder?: string
  emptyMessage?: string
  formatPrice?: (value: number) => string
  priceLabel?: string
  showResults?: boolean
}

export default function ProductSearch({
  products,
  search,
  onSearchChange,
  onSelect,
  placeholder = "Ketik nama barang...",
  emptyMessage = "Barang tidak ditemukan",
  formatPrice = (value) => `Rp ${value.toLocaleString("id-ID")}`,
  priceLabel = "Harga",
  showResults = true,
}: Props) {
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        Cari Produk
      </label>

      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />

        {search && showResults && (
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
                      Stok {item.stock} · {priceLabel}:{" "}
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={item.stock < 1}
                    onClick={() => onSelect(item)}
                    className="shrink-0 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-600 hover:bg-violet-100 disabled:opacity-40"
                  >
                    Tambah
                  </button>
                </div>
              ))
            ) : (
              <p className="p-3 text-sm text-slate-500">
                {emptyMessage}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
