"use client"

import type { ReceiptData } from "./SaleForm"

type Props = {
  receiptData: ReceiptData
  receiptWidth: "58mm" | "80mm"
  setReceiptWidth: (width: "58mm" | "80mm") => void
  onPrint: () => void
  onFinish: () => void
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`

export default function SaleSuccessModal({
  receiptData,
  receiptWidth,
  setReceiptWidth,
  onPrint,
  onFinish,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:hidden">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-600">
            ✓
          </div>

          <h2 className="mt-3 text-lg font-semibold text-slate-900">
            Transaksi Berhasil
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {receiptData.invoiceNumber}
          </p>

          <p className="mt-3 text-xl font-bold text-slate-900">
            {formatRupiah(receiptData.total)}
          </p>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Ukuran kertas struk
          </label>

          <select
            value={receiptWidth}
            onChange={(e) =>
              setReceiptWidth(
                e.target.value as "58mm" | "80mm"
              )
            }
            className={inputClass}
          >
            <option value="58mm">58 mm</option>
            <option value="80mm">80 mm</option>
          </select>
        </div>

        <div className="mt-5 space-y-2">
          <button
            type="button"
            onClick={onPrint}
            className="w-full rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-600"
          >
            Cetak Struk
          </button>

          <button
            type="button"
            onClick={onFinish}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Tidak Cetak
          </button>
        </div>
      </div>
    </div>
  )
}
