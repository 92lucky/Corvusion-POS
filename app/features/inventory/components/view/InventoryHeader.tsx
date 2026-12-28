
import Link from "next/link"
import InventoryActions from "../shared/InventoryActions"

type Props = {
  businessId: string
}

export default function InventoryHeader({ businessId }: Props) {
  return (
    <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
          <span>Home</span>
          <span>/</span>
          <span className="text-slate-600">Inventory</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Inventory
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Kelola produk, harga, dan stok toko.
        </p>
      </div>

      <div className="flex gap-2">
        <InventoryActions businessId={businessId} />

        <Link
          href="/inventory?create=1"
          className="rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-600"
        >
          <span className="mr-1.5 text-base">+</span>
          Tambah Produk
        </Link>
      </div>
    </div>
  )
}
