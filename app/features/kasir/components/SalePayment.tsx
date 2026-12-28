"use client"

import type { Dispatch, SetStateAction } from "react"

type Props = {
  paymentMethod: string
  setPaymentMethod: Dispatch<SetStateAction<string>>
  paidAmount: string
  setPaidAmount: Dispatch<SetStateAction<string>>
  total: number
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`

export default function SalePayment({
  paymentMethod,
  setPaymentMethod,
  paidAmount,
  setPaidAmount,
  total,
}: Props) {
  const paid = Number(paidAmount || 0)
  const change = paid - total

  return (
    <>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Metode Pembayaran
        </label>

        <select
          name="paymentMethod"
          value={paymentMethod}
          onChange={(e) =>
            setPaymentMethod(e.target.value)
          }
          className={inputClass}
        >
          <option value="CASH">Tunai</option>
          <option value="QRIS">QRIS</option>
          <option value="TRANSFER">Transfer</option>
        </select>
      </div>

      {paymentMethod === "CASH" && (
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Uang Diterima
          </label>

          <input
            name="paidAmount"
            type="number"
            min={total}
            value={paidAmount}
            onChange={(e) =>
              setPaidAmount(e.target.value)
            }
            placeholder="Masukkan jumlah uang"
            className={inputClass}
          />

          <div className="mt-2 flex justify-between text-sm">
            <span className="text-slate-500">
              Kembalian
            </span>

            <span className="font-semibold text-slate-900">
              {formatRupiah(Math.max(change, 0))}
            </span>
          </div>
        </div>
      )}
    </>
  )
}
