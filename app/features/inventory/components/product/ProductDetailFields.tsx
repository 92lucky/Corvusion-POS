
"use client"

import { Banknote, Package, ClipboardList } from "lucide-react"

type BusinessType = "APOTEK" | "RETAIL" | "BANGUNAN"

type FormData = {
  purchasePrice: string
  sellingPrice: string
  stock: string
  weight: string
  expiredAt: string
  dosage: string
  volume: string
  notes: string
}

type Props = {
  businessType: BusinessType
  form: FormData
  existingProduct: boolean
  onChange: (field: keyof FormData, value: string) => void
}

const inputClass =
  "h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label className="block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  )
}

function CardHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
    </div>
  )
}

export default function ProductDetailFields({
  businessType,
  form,
  existingProduct,
  onChange,
}: Props) {
  return (
    <div className="space-y-5">
      {/* Harga dan Persediaan */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-blue-50 shadow-sm">
        <CardHeader
          icon={<Banknote size={17} />}
          title="Harga dan Persediaan"
          description="Atur harga jual dan jumlah stok produk"
        />

        <div className="space-y-4 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Harga Beli">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                  Rp
                </span>
                <input
                  type="number"
                  min="0"
                  value={form.purchasePrice}
                  onChange={(event) =>
                    onChange("purchasePrice", event.target.value)
                  }
                  placeholder="0"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </Field>

            <Field label="Harga Jual">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-violet-600">
                  Rp
                </span>
                <input
                  type="number"
                  min="0"
                  value={form.sellingPrice}
                  onChange={(event) =>
                    onChange("sellingPrice", event.target.value)
                  }
                  placeholder="0"
                  className={`${inputClass} border-violet-200 bg-violet-50/30 pl-9 focus:border-violet-500`}
                />
              </div>
            </Field>
          </div>

          <div className="max-w-sm border-t border-slate-100 pt-4">
            <Field label={existingProduct ? "Stok Tambahan" : "Stok Awal"}>
              <input
                type="number"
                min="0"
                value={form.stock}
                onChange={(event) =>
                  onChange("stock", event.target.value)
                }
                placeholder="0"
                className={inputClass}
              />
              {existingProduct && (
                <p className="text-xs text-slate-400">
                  Jumlah ini akan ditambahkan ke stok yang tersedia.
                </p>
              )}
            </Field>
          </div>
        </div>
      </section>

      {/* Informasi Tambahan */}
      {(businessType === "APOTEK" ||
        businessType === "BANGUNAN") && (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <CardHeader
            icon={<Package size={17} />}
            title="Informasi Tambahan"
            description="Detail khusus sesuai jenis usaha"
          />

          <div className="p-4">
            {businessType === "APOTEK" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Tanggal Kedaluwarsa">
                  <input
                    type="date"
                    value={form.expiredAt}
                    onChange={(event) =>
                      onChange("expiredAt", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Dosis">
                  <input
                    type="text"
                    value={form.dosage}
                    onChange={(event) =>
                      onChange("dosage", event.target.value)
                    }
                    placeholder="Contoh: 500 mg"
                    className={inputClass}
                  />
                </Field>

                <div className="sm:col-span-2 sm:max-w-[calc(50%-8px)]">
                  <Field label="Volume">
                    <input
                      type="number"
                      min="0"
                      value={form.volume}
                      onChange={(event) =>
                        onChange("volume", event.target.value)
                      }
                      placeholder="Contoh: 100"
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>
            )}

            {businessType === "BANGUNAN" && (
              <div className="max-w-sm">
                <Field label="Berat">
                  <input
                    type="number"
                    min="0"
                    value={form.weight}
                    onChange={(event) =>
                      onChange("weight", event.target.value)
                    }
                    placeholder="Masukkan berat"
                    className={inputClass}
                  />
                </Field>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Catatan */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <CardHeader
          icon={<ClipboardList size={17} />}
          title="Catatan Produk"
          description="Informasi tambahan jika diperlukan"
        />

        <div className="p-4">
          <textarea
            value={form.notes}
            onChange={(event) =>
              onChange("notes", event.target.value)
            }
            rows={3}
            placeholder="Tambahkan catatan produk..."
            className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>
      </section>
    </div>
  )
}
