
import Link from "next/link"

import ProductForm from "../product/ProductForm"
import ProductList from "../product/ProductList"
import SearchProduct from "../shared/SearchProduct"
import CategoryFilter from "../category/CategoryFilter"

import InventoryHeader from "./InventoryHeader"
import InventoryStats from "./InventoryStats"
import InventoryTips from "./InventoryTips"

import type {
  InventoryProducts,
  InventoryStats as InventoryStatsData,
} from "../../query/inventory.query"

import type {
  ProductFormOptions,
} from "../../query/product-form.query"

import type {
  BusinessType,
} from "../product/product-form.types"

type Props = {
  businessId: string
  businessType: BusinessType
  products: InventoryProducts["products"]
  categories: ProductFormOptions["categories"]
  suppliers: ProductFormOptions["suppliers"]
  units: ProductFormOptions["units"]
  totalProducts: InventoryStatsData["totalProducts"]
  lowStock: InventoryStatsData["lowStock"]
  outOfStock: InventoryStatsData["outOfStock"]
  totalStockValue: InventoryStatsData["totalStockValue"]
  page: number
  totalPages: number
  showForm: boolean
  editingProduct?: InventoryProducts["products"][number]
}

export default function InventoryPageContent({
  businessId,
  businessType,
  products,
  categories,
  suppliers,
  units,
  totalProducts,
  lowStock,
  outOfStock,
  totalStockValue,
  page,
  totalPages,
  showForm,
  editingProduct,
}: Props) {
  return (
    <main className="min-h-screen bg-slate-50/60 p-5 sm:p-6 lg:p-8">
      <InventoryHeader businessId={businessId} />

      {showForm && (
        <section className="mb-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-semibold text-slate-900">
                {editingProduct ? "Edit Produk" : "Tambah Produk"}
              </h2>


            </div>

            <Link
              href="/inventory"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              title="Tutup"
            >
              ×
            </Link>
          </div>

          <div className="p-5 sm:p-6">
            <ProductForm
              categories={categories}
              suppliers={suppliers}
              units={units}
              businessType={businessType}
              product={editingProduct}
            />
          </div>
        </section>
      )}

      <InventoryStats
        totalProducts={totalProducts}
        lowStock={lowStock}
        outOfStock={outOfStock}
        totalStockValue={totalStockValue}
      />

      <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="min-w-0 flex-1">
            <SearchProduct />
          </div>

          <div className="lg:w-56">
            <CategoryFilter categories={categories} />
          </div>
        </div>
      </section>

      <ProductList
        products={products}
        businessType={businessType}
        page={page}
        totalPages={totalPages}
      />

      <InventoryTips />
    </main>
  )
}
