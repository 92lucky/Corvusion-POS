
import SectionTitle from "../shared/SectionTitle"
import LaporanStok from "./LaporanStock"
import ProdukTerlaris from "./ProdukTerlaris"

type Props = {
  products: React.ComponentProps<typeof LaporanStok>["products"]
  bestSelling: React.ComponentProps<typeof ProdukTerlaris>["products"]
}

export default function LaporanOperasional({
  products,
  bestSelling,
}: Props) {
  return (
    <section className="space-y-6">
      <SectionTitle
        title="Operasional"
        description="Pantau kondisi stok dan performa produk."
      />

      <div className="grid min-w-0 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="min-w-0 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Kondisi Stok
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Ringkasan persediaan produk saat ini
            </p>
          </div>

          <LaporanStok products={products} />
        </section>

        <section className="min-w-0 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Produk Terlaris
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Produk dengan penjualan tertinggi
            </p>
          </div>

          <ProdukTerlaris products={bestSelling} />
        </section>
      </div>
    </section>
  )
}
