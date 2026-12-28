"use client"

import { useState } from "react"
import { createSale } from "../actions/sale.action"
import { Receipt } from "./receipt"
import LoadingButton from "@/app/components/shared/loading/LoadingButton"
import SaleProductSearch from "./SaleProductSearch"
import SaleCart from "./SaleCart"
import SalePayment from "./SalePayment"
import SaleSuccessModal from "./SaleSuccessModal"
import type { CartItem } from "./SaleProductSearch"

type Customer = {
  id: string
  name: string
}

type Props = {
  products: import("./SaleProductSearch").Product[]
  customers: Customer[]
}

export type ReceiptData = {
  invoiceNumber: string
  date: string
  items: {
    name: string
    quantity: number
    price: number
    subtotal: number
  }[]
  subtotal: number
  discount: number
  total: number
  paymentMethod: string
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`

export default function SaleForm({
  products,
  customers,
}: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [productSearch, setProductSearch] = useState("")
  const [showProducts, setShowProducts] = useState(false)

  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const [paymentMethod, setPaymentMethod] = useState("CASH")
  const [paidAmount, setPaidAmount] = useState("")

  const [receiptData, setReceiptData] =
    useState<ReceiptData | null>(null)

  const [receiptWidth, setReceiptWidth] =
    useState<"58mm" | "80mm">("58mm")

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  )

  const total = subtotal
  const paid = Number(paidAmount || 0)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError("")

    try {
      if (cartItems.length === 0) {
        throw new Error("Keranjang masih kosong")
      }

      if (
        cartItems.some(
          (item) =>
            item.quantity < 1 ||
            item.quantity > item.stock
        )
      ) {
        throw new Error("Jumlah barang tidak valid")
      }

      if (paymentMethod === "CASH" && paid < total) {
        throw new Error("Uang pembayaran kurang")
      }

      const sale = await createSale({
        customerId:
          String(formData.get("customerId") || "") ||
          undefined,

        paymentMethod,

        discount: 0,
        tax: 0,

        paidAmount:
          paymentMethod === "CASH"
            ? paid
            : total,

        notes: "",

        items: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          sellingPrice: item.price,
        })),
      })

      setReceiptData({
        invoiceNumber: sale.invoiceNumber,
        date: new Date().toLocaleString("id-ID"),
        items: cartItems.map((item) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          subtotal: item.quantity * item.price,
        })),
        subtotal: Number(sale.subtotal),
        discount: Number(sale.discount),
        total: Number(sale.total),
        paymentMethod: sale.paymentMethod,
      })
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Gagal memproses transaksi"
      )
    } finally {
      setLoading(false)
    }
  }

  function finishTransaction() {
    window.location.reload()
  }

  function handlePrint() {
    window.print()
    finishTransaction()
  }

  return (
    <>
      <form action={handleSubmit} className="space-y-5">
        {/* Customer */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Pelanggan
          </label>

          <select name="customerId" className={inputClass}>
            <option value="">Pelanggan umum</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <SaleProductSearch
          products={products}
          productSearch={productSearch}
          setProductSearch={setProductSearch}
          showProducts={showProducts}
          setShowProducts={setShowProducts}
          cartItems={cartItems}
          setCartItems={setCartItems}
          setError={setError}
        />

        <SaleCart
          cartItems={cartItems}
          setCartItems={setCartItems}
          setError={setError}
        />

        {/* Total */}
        <div className="space-y-2 border-y border-slate-100 py-3">
          <div className="flex justify-between text-sm text-slate-500">
            <span>Subtotal</span>
            <span>{formatRupiah(subtotal)}</span>
          </div>

          <div className="flex justify-between text-base font-bold text-slate-900">
            <span>Total</span>
            <span>{formatRupiah(total)}</span>
          </div>
        </div>

        <SalePayment
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          paidAmount={paidAmount}
          setPaidAmount={setPaidAmount}
          total={total}
        />

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <LoadingButton
          type="submit"
          isLoading={loading}
          loadingText="Memproses Pembayaran..."
          disabled={cartItems.length === 0}
          className="w-full bg-violet-500 text-white hover:bg-violet-600 disabled:opacity-50"
        >
          Bayar
        </LoadingButton>
      </form>

      {receiptData && (
        <>
          <SaleSuccessModal
            receiptData={receiptData}
            receiptWidth={receiptWidth}
            setReceiptWidth={setReceiptWidth}
            onPrint={handlePrint}
            onFinish={finishTransaction}
          />

          <Receipt
            invoiceNumber={receiptData.invoiceNumber}
            date={receiptData.date}
            items={receiptData.items}
            subtotal={receiptData.subtotal}
            discount={receiptData.discount}
            total={receiptData.total}
            paymentMethod={receiptData.paymentMethod}
            width={receiptWidth}
          />

          <style jsx global>{`
            @media print {
              @page {
                size: ${receiptWidth} auto;
                margin: 0;
              }

              body * {
                visibility: hidden !important;
              }

              #receipt,
              #receipt * {
                visibility: visible !important;
              }

              #receipt {
                display: block !important;
                position: absolute !important;
                top: 0;
                left: 0;
                margin: 0 !important;
              }
            }
          `}</style>
        </>
      )}
    </>
  )
}
