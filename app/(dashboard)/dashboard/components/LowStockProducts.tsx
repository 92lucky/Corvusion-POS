
type LowStockProduct = {
  id: string
  name: string
  minimumStock: number
  stock: number
  unit: {
    symbol: string | null
  } | null
}

type Props = {
  products: LowStockProduct[]
}

export default function LowStockProducts({ products }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Stok Perlu Diperhatikan
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Produk dengan stok rendah
            </p>
          </div>

          {products.length > 0 && (
            <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-600">
              {products.length}
            </span>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="px-5 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-lg">
            ✓
          </div>

          <p className="mt-3 text-sm font-medium text-slate-700">
            Semua stok aman
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Tidak ada produk yang perlu direstock.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between px-5 py-4 transition hover:bg-slate-50/60"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {product.name}
                </p>

                <p className="mt-0.5 text-xs text-slate-400">
                  Minimum {product.minimumStock}{" "}
                  {product.unit?.symbol || "unit"}
                </p>
              </div>

              <div className="ml-4 text-right">
                <p className="text-sm font-bold text-amber-600">
                  {product.stock}
                </p>

                <p className="text-[11px] text-slate-400">
                  {product.unit?.symbol || "unit"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
