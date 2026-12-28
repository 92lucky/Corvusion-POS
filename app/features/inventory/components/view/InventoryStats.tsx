
type Props = {
  totalProducts: number
  lowStock: number
  outOfStock: number
  totalStockValue: number
}

function formatPrice(value: number) {
  return value.toLocaleString("id-ID")
}

export default function InventoryStats({
  totalProducts,
  lowStock,
  outOfStock,
  totalStockValue,
}: Props) {
  return (
    <section className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
      <div className="rounded-xl bg-blue-50 p-5">
        <p className="text-sm font-medium text-blue-700">
          Total Produk
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-blue-950">
          {totalProducts.toLocaleString("id-ID")}
        </p>
        <p className="mt-2 text-xs text-blue-600">
          Produk dalam inventory
        </p>
      </div>

      <div className="rounded-xl bg-amber-50 p-5">
        <p className="text-sm font-medium text-amber-700">
          Stok Rendah
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-amber-950">
          {lowStock}
        </p>
        <p className="mt-2 text-xs text-amber-600">
          Perlu restock
        </p>
      </div>

      <div className="rounded-xl bg-red-50 p-5">
        <p className="text-sm font-medium text-red-700">
          Stok Habis
        </p>
        <p className="mt-3 text-2xl font-bold tracking-tight text-red-950">
          {outOfStock}
        </p>
        <p className="mt-2 text-xs text-red-600">
          Segera tambah stok
        </p>
      </div>

      <div className="rounded-xl bg-violet-50 p-5">
        <p className="text-sm font-medium text-violet-700">
          Nilai Stok
        </p>
        <p className="mt-3 truncate text-xl font-bold tracking-tight text-violet-950">
          Rp {formatPrice(totalStockValue)}
        </p>
        <p className="mt-2 text-xs text-violet-600">
          Berdasarkan harga modal
        </p>
      </div>
    </section>
  )
}
