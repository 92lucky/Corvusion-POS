"use client"

import { useState } from "react"
import { createPurchase } from "../actions/purchase.action"
import InvoiceScanner from "./InvoiceScanner"
import PurchaseProductSection, {
  type CartItem,
  type Category,
  type Product,
  type Unit,
} from "./PurchaseProductSection"
import PurchaseCart from "./PurchaseCart"


type Supplier = {
  id: string
  name: string
}

type BusinessType = "APOTEK" | "RETAIL" | "BANGUNAN"

type Props = {
  suppliers: Supplier[]
  products: Product[]
  categories: Category[]
  units: Unit[]
  businessType: BusinessType
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

export default function PurchaseForm({
  suppliers,
  products,
  categories,
  units,
  businessType,
}: Props) {
  const [localProducts, setLocalProducts] = useState(products)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [savingPurchase, setSavingPurchase] = useState(false)
  const [error, setError] = useState("")

  function addToCart(newItem: CartItem) {
    setCartItems((current) => {
      const existingIndex = current.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.unitId === newItem.unitId
      )

      if (existingIndex === -1) {
        return [...current, newItem]
      }

      return current.map((item, index) =>
        index === existingIndex
          ? {
              ...item,
              quantity: item.quantity + newItem.quantity,
              purchasePrice: newItem.purchasePrice,
            }
          : item
      )
    })
  }

  function updateCartItem(
    index: number,
    field: "quantity" | "purchasePrice",
    value: number
  ) {
    setCartItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      )
    )
  }

  function removeCartItem(index: number) {
    setCartItems((current) =>
      current.filter((_, itemIndex) => itemIndex !== index)
    )
  }

  async function handleSubmit(formData: FormData) {
    setError("")

    if (cartItems.length === 0) {
      setError("Keranjang pembelian masih kosong")
      return
    }

    const invalidItem = cartItems.some(
      (item) =>
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        !Number.isFinite(item.purchasePrice) ||
        item.purchasePrice < 0
    )

    if (invalidItem) {
      setError("Jumlah atau harga barang tidak valid")
      return
    }

    const invoiceNumber = String(
      formData.get("invoiceNumber") || ""
    ).trim()

    if (!invoiceNumber) {
      setError("Nomor invoice wajib diisi")
      return
    }

    const paymentMethod = String(
      formData.get("paymentMethod") || ""
    )

    if (!paymentMethod) {
      setError("Metode pembayaran wajib dipilih")
      return
    }

    setSavingPurchase(true)

    try {
      await createPurchase({
        supplierId:
          String(formData.get("supplierId") || "") || undefined,
        invoiceNumber,
        paymentMethod,
        items: cartItems,
        discount: 0,
        tax: 0,
        notes: "",
      })

      window.location.reload()
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Gagal menyimpan pembelian"
      )
    } finally {
      setSavingPurchase(false)
    }
  }

  return (
    <form
      action={handleSubmit}
      className="max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Tambah Pembelian
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Tambahkan beberapa barang dalam satu invoice.
        </p>

        {businessType === "APOTEK" && <InvoiceScanner />}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            Nomor Invoice
          </label>

          <input
            name="invoiceNumber"
            required
            placeholder="Contoh: PB-001"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-600">
            Supplier
          </label>

          <select name="supplierId" className={inputClass}>
            <option value="">Pilih supplier</option>

            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <PurchaseProductSection
        products={localProducts}
        categories={categories}
        units={units}
        businessType={businessType}
        onAddToCart={addToCart}
        onProductsChange={setLocalProducts}
      />

      <PurchaseCart
        items={cartItems}
        products={localProducts}
        onUpdate={updateCartItem}
        onRemove={removeCartItem}
      />

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600">
          Pembayaran
        </label>

        <select
          name="paymentMethod"
          required
          className={inputClass}
        >
          <option value="">Pilih pembayaran</option>
          <option value="CASH">Tunai</option>
          <option value="TRANSFER">Transfer</option>
          <option value="QRIS">QRIS</option>
        </select>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 px-3 py-2">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={savingPurchase || cartItems.length === 0}
        className="w-full rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {savingPurchase ? "Menyimpan..." : "Simpan Pembelian"}
      </button>
    </form>
  )
}
