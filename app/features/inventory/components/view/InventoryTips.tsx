
export default function InventoryTips() {
  return (
    <section className="mt-5 flex flex-col gap-4 rounded-xl bg-emerald-50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-emerald-800">
          Tips Inventory
        </p>

        <p className="mt-1 text-xs leading-5 text-emerald-700/70">
          Atur minimum stok agar kamu mengetahui produk yang perlu direstock.
        </p>
      </div>

      <button
        type="button"
        className="rounded-lg border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
      >
        Atur Minimum Stok
      </button>
    </section>
  )
}
