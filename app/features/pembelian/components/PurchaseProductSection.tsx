
"use client"

import { useMemo, useState } from "react"
import { createProduct } from "../../inventory/actions/product.action"
import ProductSearch from "../../shared/components/ProductSearch"
import PurchaseProductCreateForm, {
  type NewProductData,
} from "./PurchaseProductCreateForm"
import PurchaseProductSelection from "./PurchaseProductSelection"

export type Unit = {
  id: string
  name: string
  symbol?: string | null
}

export type Product = {
  id: string
  name: string
  purchasePrice: number
  stock: number
  unitId: string | null
  unit: Unit | null
  productUnits: {
    unitId: string
    conversionFactor: number
    unit: Unit
  }[]
}

export type Category = {
  id: string
  name: string
}

export type CartItem = {
  productId: string
  unitId: string
  quantity: number
  purchasePrice: number
}

type BusinessType = "APOTEK" | "RETAIL" | "BANGUNAN"

type Props = {
  products: Product[]
  categories: Category[]
  units: Unit[]
  businessType: BusinessType
  onAddToCart: (item: CartItem) => void
  onProductsChange: (products: Product[]) => void
}

const initialNewProduct: NewProductData = {
  name: "",
  barcode: "",
  categoryId: "",
  unitId: "",
  sellingPrice: "",
  minimumStock: "0",
  weight: "",
  expiredAt: "",
  dosage: "",
  volume: "",
  notes: "",
}

export default function PurchaseProductSection({
  products,
  categories,
  units,
  businessType,
  onAddToCart,
  onProductsChange,
}: Props) {
  const [search, setSearch] = useState("")
  const [productId, setProductId] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [purchasePrice, setPurchasePrice] = useState("")
  const [purchaseUnitId, setPurchaseUnitId] = useState("")

  const [creatingProduct, setCreatingProduct] = useState(false)
  const [creatingProductLoading, setCreatingProductLoading] = useState(false)

  const [error, setError] = useState("")
  const [newProduct, setNewProduct] = useState(initialNewProduct)

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === productId),
    [products, productId]
  )

  function setNewProductField(
    field: keyof NewProductData,
    value: string
  ) {
    setNewProduct((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function selectProduct(product: Product) {
    setProductId(product.id)
    setSearch(product.name)
    setPurchasePrice(String(product.purchasePrice))
    setPurchaseUnitId(product.unitId || "")
    setCreatingProduct(false)
    setError("")
  }

  function resetSelection() {
    setProductId("")
    setSearch("")
    setQuantity("1")
    setPurchasePrice("")
    setPurchaseUnitId("")
  }

  function openCreateProduct() {
    setCreatingProduct(true)
    setNewProduct((current) => ({
      ...current,
      name: search.trim(),
    }))
    setError("")
  }

  function cancelCreateProduct() {
    setCreatingProduct(false)
    setError("")
  }

  function addToCart() {
    setError("")

    if (!selectedProduct) {
      setError("Pilih barang terlebih dahulu")
      return
    }

    if (!purchaseUnitId) {
      setError("Satuan pembelian wajib dipilih")
      return
    }

    const quantityValue = Number(quantity)
    const priceValue = Number(purchasePrice)

    if (!Number.isInteger(quantityValue) || quantityValue < 1) {
      setError("Jumlah harus berupa bilangan bulat lebih dari 0")
      return
    }

    if (!Number.isFinite(priceValue) || priceValue < 0) {
      setError("Harga beli tidak valid")
      return
    }

    onAddToCart({
      productId: selectedProduct.id,
      unitId: purchaseUnitId,
      quantity: quantityValue,
      purchasePrice: priceValue,
    })

    resetSelection()
  }

  async function handleCreateProduct() {
    setError("")

    const name = newProduct.name.trim()

    if (name.length < 2) {
      setError("Nama barang minimal 2 karakter")
      return
    }

    if (!newProduct.categoryId) {
      setError("Kategori wajib dipilih")
      return
    }

    const sellingPrice = Number(newProduct.sellingPrice || 0)

    if (!Number.isFinite(sellingPrice) || sellingPrice < 0) {
      setError("Harga jual tidak valid")
      return
    }

    const minimumStock = Number(newProduct.minimumStock || 0)

    if (!Number.isFinite(minimumStock) || minimumStock < 0) {
      setError("Stok minimum tidak valid")
      return
    }

    setCreatingProductLoading(true)

    try {
      const product = await createProduct({
        productUnits: [],
        name,
        barcode: newProduct.barcode || undefined,
        categoryId: newProduct.categoryId,
        supplierId: undefined,
        unitId: newProduct.unitId || undefined,
        purchasePrice: 0,
        sellingPrice,
        stock: 0,
        minimumStock,
        weight:
          businessType === "BANGUNAN"
            ? Number(newProduct.weight || 0)
            : undefined,
        expiredAt:
          businessType === "APOTEK"
            ? newProduct.expiredAt
            : "",
        dosage:
          businessType === "APOTEK"
            ? newProduct.dosage
            : "",
        volume:
          businessType === "APOTEK"
            ? newProduct.volume || undefined
            : undefined,
        notes: newProduct.notes || "",
      })

      const selectedUnit =
        units.find((unit) => unit.id === product.unitId) || null

      const newProductData: Product = {
        id: product.id,
        name: product.name,
        purchasePrice: 0,
        stock: 0,
        unitId: product.unitId || null,
        unit: selectedUnit,
        productUnits: [],
      }

      const updatedProducts = [...products, newProductData]

      onProductsChange(updatedProducts)
      selectProduct(newProductData)

      setNewProduct(initialNewProduct)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Gagal membuat barang"
      )
    } finally {
      setCreatingProductLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <ProductSearch
          products={products.map((product) => ({
            id: product.id,
            name: product.name,
            stock: product.stock,
            price: product.purchasePrice,
          }))}
          search={search}
          onSearchChange={(value) => {
            setSearch(value)
            setError("")

            if (selectedProduct && value !== selectedProduct.name) {
              setProductId("")
              setPurchasePrice("")
              setPurchaseUnitId("")
            }

            if (creatingProduct) {
              setNewProductField("name", value)
            }
          }}
          onSelect={(product) => {
            const selected = products.find(
              (item) => item.id === product.id
            )

            if (selected) {
              selectProduct(selected)
            }
          }}
          priceLabel="Harga beli"
          showResults={!selectedProduct && !creatingProduct}
        />

        {search && !selectedProduct && !creatingProduct && (
          <button
            type="button"
            onClick={openCreateProduct}
            className="mt-2 w-full border-t border-slate-100 px-3 py-2.5 text-left text-sm font-medium text-violet-600 hover:bg-violet-50"
          >
            + Tambah barang baru
          </button>
        )}

        {!search && !selectedProduct && !creatingProduct && (
          <button
            type="button"
            onClick={openCreateProduct}
            className="mt-2 text-sm font-medium text-violet-600 hover:text-violet-700"
          >
            + Tambah barang baru
          </button>
        )}
      </div>

      {creatingProduct && (
        <PurchaseProductCreateForm
          categories={categories}
          units={units}
          businessType={businessType}
          newProduct={newProduct}
          loading={creatingProductLoading}
          onChange={setNewProductField}
          onCancel={cancelCreateProduct}
          onSubmit={handleCreateProduct}
        />
      )}

      {selectedProduct && (
        <PurchaseProductSelection
          product={selectedProduct}
          purchaseUnitId={purchaseUnitId}
          quantity={quantity}
          purchasePrice={purchasePrice}
          onUnitChange={setPurchaseUnitId}
          onQuantityChange={setQuantity}
          onPurchasePriceChange={setPurchasePrice}
          onCancel={resetSelection}
          onAddToCart={addToCart}
        />
      )}

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
