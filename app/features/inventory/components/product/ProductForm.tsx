
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import {
  createProduct,
  updateProduct,
  findExistingProduct,
} from "../../actions/product.action"

import ProductBasicInfo from "./ProductBasicInfo"
import ProductImageUpload from "./ProductImageUpload"
import ProductUnitSection from "./ProductUnitSection"
import ProductDetailFields from "./ProductDetailFields"

import type {
  Option,
  Product,
  ExistingProduct,
  ProductFormData,
  ProductUnit,
  BusinessType,
} from "./product-form.types"

type Props = {
  categories: Option[]
  suppliers: Option[]
  units: Option[]
  businessType: BusinessType
  product?: Product
}

export default function ProductForm({
  categories: initialCategories,
  suppliers,
  units,
  businessType,
  product,
}: Props) {
  const router = useRouter()

  const [categories, setCategories] = useState(initialCategories)
  const [existingProduct, setExistingProduct] =
    useState<ExistingProduct | null>(null)

  const [checking, setChecking] = useState(false)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)

  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? "")

  const [productUnits, setProductUnits] = useState<ProductUnit[]>(
    product?.productUnits.map((item) => ({
      unitId: item.unitId,
      conversionFactor: String(item.conversionFactor),
    })) ?? []
  )

  const isEdit = Boolean(product)

  const [form, setForm] = useState<ProductFormData>({
    name: product?.name ?? "",
    barcode: product?.barcode ?? "",
    categoryId: product?.categoryId ?? "",
    supplierId: product?.supplierId ?? "",
    unitId: product?.unitId ?? "",

    purchasePrice: product?.purchasePrice
      ? String(product.purchasePrice)
      : "",

    sellingPrice: product?.sellingPrice
      ? String(product.sellingPrice)
      : "",

    stock: product ? String(product.stock) : "",

    weight: product?.weight
      ? String(product.weight)
      : "",

    expiredAt: product?.expiredAt
      ? new Date(product.expiredAt).toISOString().split("T")[0]
      : "",

    dosage: product?.dosage ?? "",

    volume: product?.volume
      ? String(product.volume)
      : "",

    notes: product?.notes ?? "",
  })

  function setField(field: keyof ProductFormData, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function handleNameChange(value: string) {
    setField("name", value)

    if (isEdit) return

    const name = value.trim()

    if (name.length < 2) {
      setExistingProduct(null)
      return
    }

    setChecking(true)

    try {
      const found = await findExistingProduct(name)

      if (!found) {
        setExistingProduct(null)
        return
      }

      setExistingProduct(found)

      setProductUnits(
        found.productUnits.map((item) => ({
          unitId: item.unitId,
          conversionFactor: String(item.conversionFactor),
        }))
      )

      setForm((current) => ({
        ...current,
        name: found.name,
        barcode: found.barcode ?? "",
        categoryId: found.categoryId ?? "",
        supplierId: found.supplierId ?? "",
        unitId: found.unitId ?? "",
        purchasePrice:
          found.purchasePrice != null
            ? String(found.purchasePrice)
            : "",
        sellingPrice:
          found.sellingPrice != null
            ? String(found.sellingPrice)
            : "",
        stock: "",
        weight:
          found.weight != null
            ? String(found.weight)
            : "",
        expiredAt: found.expiredAt
          ? new Date(found.expiredAt).toISOString().split("T")[0]
          : "",
        dosage: found.dosage ?? "",
        volume:
          found.volume != null
            ? String(found.volume)
            : "",
        notes: found.notes ?? "",
      }))
    } catch {
      setExistingProduct(null)
    } finally {
      setChecking(false)
    }
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    setLoading(true)

    try {
      if (!form.categoryId) {
        throw new Error("Kategori wajib dipilih")
      }

      const additionalStock = Number(form.stock || 0)

      if (additionalStock < 0) {
        throw new Error("Stok tambahan tidak valid")
      }

      if (
        productUnits.some(
          (item) =>
            !item.unitId ||
            !Number.isInteger(Number(item.conversionFactor)) ||
            Number(item.conversionFactor) <= 0
        )
      ) {
        throw new Error(
          "Lengkapi satuan alternatif dan faktor konversinya"
        )
      }

      const alternativeIds = productUnits.map(
        (item) => item.unitId
      )

      if (new Set(alternativeIds).size !== alternativeIds.length) {
        throw new Error("Satuan alternatif tidak boleh duplikat")
      }

      if (alternativeIds.includes(form.unitId)) {
        throw new Error(
          "Satuan alternatif tidak boleh sama dengan satuan dasar"
        )
      }

      const stock = existingProduct
        ? existingProduct.stock + additionalStock
        : additionalStock

      const input = {
        name: form.name,
        imageUrl: imageUrl || "",
        categoryId: form.categoryId,
        barcode: form.barcode,
        supplierId: form.supplierId,
        unitId: form.unitId,

        productUnits: productUnits.map((item) => ({
          unitId: item.unitId,
          conversionFactor: Number(item.conversionFactor),
        })),

        purchasePrice: Number(form.purchasePrice || 0),
        sellingPrice: Number(form.sellingPrice || 0),

        stock,
        minimumStock: 0,

        weight:
          businessType === "BANGUNAN"
            ? Number(form.weight || 0)
            : undefined,

        expiredAt:
          businessType === "APOTEK"
            ? form.expiredAt
            : "",

        dosage:
          businessType === "APOTEK"
            ? form.dosage
            : "",

        volume:
          businessType === "APOTEK"
            ? form.volume || undefined
            : undefined,

        notes: form.notes,
      }

      if (product) {
        await updateProduct(product.id, input)
        toast.success("Barang berhasil diperbarui")
      } else if (existingProduct) {
        await updateProduct(existingProduct.id, input)
        toast.success("Stok barang berhasil ditambahkan")
      } else {
        await createProduct(input)
        toast.success("Barang berhasil ditambahkan")
      }

      router.refresh()
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Gagal menyimpan barang"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          {isEdit ? "Edit Produk" : "Tambah Produk"}
        </h2>
        <p className="text-sm text-slate-500">
          Kelola informasi, satuan, harga, dan persediaan barang.
        </p>
      </div>

      {/* Existing Product Notice */}
      {existingProduct && !isEdit && (
        <div className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm text-violet-800">
          <p className="font-semibold">Barang sudah terdaftar</p>
          <p className="mt-1 text-xs">
            Data produk otomatis terisi. Masukkan stok tambahan saja.
          </p>
          <p className="mt-2 font-medium">
            Stok saat ini: {existingProduct.stock}
          </p>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Left: Product Information */}
        <div className="min-w-0 space-y-5">
          <ProductBasicInfo
            name={form.name}
            categoryId={form.categoryId}
            supplierId={form.supplierId}
            categories={categories}
            suppliers={suppliers}
            checking={checking}
            onNameChange={handleNameChange}
            onCategoryChange={(value) =>
              setField("categoryId", value)
            }
            onSupplierChange={(value) =>
              setField("supplierId", value)
            }
            onCategoryCreated={(category) => {
              setCategories((current) => [...current, category])
              setField("categoryId", category.id)
            }}
          />

          <ProductUnitSection
            units={units}
            unitId={form.unitId}
            productUnits={productUnits}
            onUnitChange={(value) => setField("unitId", value)}
            onProductUnitsChange={setProductUnits}
          />

          <ProductDetailFields
            businessType={businessType}
            form={form}
            existingProduct={Boolean(existingProduct)}
            onChange={setField}
          />
        </div>

        {/* Right: Product Image */}
        <aside className="min-w-0 space-y-5">
          <ProductImageUpload
            imageUrl={imageUrl}
            onImageChange={setImageUrl}
            onError={(message) => toast.error(message)}
            onUploadingChange={setUploading}
            disabled={loading}
          />
        </aside>
      </div>

      {/* Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          Pastikan informasi produk sudah benar sebelum disimpan.
        </p>

        <button
          type="submit"
          disabled={loading || checking || uploading}
          className="inline-flex items-center justify-center rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Menyimpan..."
            : isEdit
              ? "Simpan Perubahan"
              : existingProduct
                ? "Tambah Stok"
                : "Simpan Produk"}
        </button>
      </div>
    </form>
  )

}
