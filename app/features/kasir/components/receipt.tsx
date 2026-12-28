
type ReceiptItem = {
  name: string
  quantity: number
  price: number
  subtotal: number
}

type ReceiptProps = {
  businessName?: string
  invoiceNumber: string
  date: string
  cashierName?: string
  items: ReceiptItem[]
  subtotal: number
  discount: number
  total: number
  paymentMethod: string
  width?: "58mm" | "80mm"
}

export function Receipt({
  businessName,
  invoiceNumber,
  date,
  cashierName,
  items,
  subtotal,
  discount,
  total,
  paymentMethod,
  width = "58mm",
}: ReceiptProps) {
  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value)

  return (
    <div
      id="receipt"
      style={{ width }}
      className="hidden bg-white p-2 font-mono text-[11px] leading-relaxed text-black print:block print:mx-auto print:p-0"
    >
      {/* Header */}
      <div className="mb-3 text-center">
        {businessName && (
          <h2 className="text-base font-bold uppercase">
            {businessName}
          </h2>
        )}

        <p>Terima kasih telah berbelanja</p>
      </div>

      <div className="border-t border-dashed border-black py-2">
        <p>No: {invoiceNumber}</p>
        <p>Tanggal: {date}</p>

        {cashierName && (
          <p>Kasir: {cashierName}</p>
        )}
      </div>

      <div className="border-t border-dashed border-black py-2">
        {items.map((item, index) => (
          <div key={index} className="mb-2">
            <p className="font-bold break-words">
              {item.name}
            </p>

            <div className="flex justify-between gap-2">
              <span>
                {item.quantity} x {formatRupiah(item.price)}
              </span>

              <span className="shrink-0">
                {formatRupiah(item.subtotal)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="border-t border-dashed border-black py-2">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Diskon</span>
          <span>{formatRupiah(discount)}</span>
        </div>

        <div className="mt-1 flex justify-between text-sm font-bold">
          <span>TOTAL</span>
          <span>{formatRupiah(total)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="border-t border-dashed border-black py-2">
        <p>Metode pembayaran:</p>
        <p className="font-bold">{paymentMethod}</p>
      </div>

      {/* Footer */}
      <div className="mt-3 text-center">
        <p className="font-bold">
          Terima kasih!
        </p>
        <p>Selamat berbelanja kembali</p>
      </div>
    </div>
  )
}
