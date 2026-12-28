
"use client"

import { Plus, Trash2, Package } from "lucide-react"

type Option = {
  id: string
  name: string
  symbol?: string | null
}

type ProductUnit = {
  unitId: string
  conversionFactor: string
}

type Props = {
  units: Option[]
  unitId: string
  productUnits: ProductUnit[]
  onUnitChange: (value: string) => void
  onProductUnitsChange: (value: ProductUnit[]) => void
}

const inputClass =
  "h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"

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

export default function ProductUnitSection({
  units,
  unitId,
  productUnits,
  onUnitChange,
  onProductUnitsChange,
}: Props) {
  const availableUnits = units.filter(
    (unit) =>
      unit.id !== unitId &&
      !productUnits.some((item) => item.unitId === unit.id)
  )

  const baseUnit = units.find((unit) => unit.id === unitId)

  function addProductUnit() {
    if (!availableUnits.length) return

    onProductUnitsChange([
      ...productUnits,
      {
        unitId: availableUnits[0].id,
        conversionFactor: "1",
      },
    ])
  }

  function updateProductUnit(
    index: number,
    field: keyof ProductUnit,
    value: string
  ) {
    onProductUnitsChange(
      productUnits.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    )
  }

  function removeProductUnit(index: number) {
    onProductUnitsChange(
      productUnits.filter((_, i) => i !== index)
    )
  }

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-purple-50 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <Package size={17} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Satuan Barang
          </h3>
          <p className="text-xs text-slate-400">
            Atur satuan penjualan dan konversi produk
          </p>
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* Base Unit */}
        <div className="max-w-sm">
          <Field label="Satuan Dasar">
            <select
              value={unitId}
              onChange={(event) => onUnitChange(event.target.value)}
              className={inputClass}
              required
            >
              <option value="">Pilih satuan dasar</option>
              {units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.name}
                  {unit.symbol ? ` (${unit.symbol})` : ""}
                </option>
              ))}
            </select>
          </Field>

          <p className="mt-1.5 text-xs text-slate-400">
            Satuan terkecil yang digunakan untuk menghitung stok.
          </p>
        </div>

        {/* Alternative Units */}
        <div className="border-t border-slate-100 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-semibold text-slate-700">
                Satuan Alternatif
              </h4>
              <p className="mt-0.5 text-xs text-slate-400">
                Tambahkan satuan untuk pembelian atau penjualan.
              </p>
            </div>

            <button
              type="button"
              onClick={addProductUnit}
              disabled={!unitId || availableUnits.length === 0}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 text-xs font-semibold text-violet-700 transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={14} />
              Tambah Satuan
            </button>
          </div>

          {productUnits.length === 0 ? (
            <div className="flex items-center gap-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-4">
              <Package size={18} className="shrink-0 text-slate-400" />
              <div>
                <p className="text-xs font-medium text-slate-600">
                  Belum ada satuan alternatif
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Produk akan menggunakan satuan dasar saja.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {productUnits.map((item, index) => (
                <div
                  key={`${index}-${item.unitId}`}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(90px,120px)_36px] items-end gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3"
                >
                  <Field label="Satuan Alternatif">
                    <select
                      value={item.unitId}
                      onChange={(event) =>
                        updateProductUnit(
                          index,
                          "unitId",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    >
                      {units
                        .filter(
                          (unit) =>
                            unit.id !== unitId &&
                            (unit.id === item.unitId ||
                              !productUnits.some(
                                (other, otherIndex) =>
                                  otherIndex !== index &&
                                  other.unitId === unit.id
                              ))
                        )
                        .map((unit) => (
                          <option key={unit.id} value={unit.id}>
                            {unit.name}
                            {unit.symbol ? ` (${unit.symbol})` : ""}
                          </option>
                        ))}
                    </select>
                  </Field>

                  <Field label={`Jumlah ${baseUnit?.name ?? "Dasar"}`}>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.conversionFactor}
                      onChange={(event) =>
                        updateProductUnit(
                          index,
                          "conversionFactor",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />
                  </Field>

                  <button
                    type="button"
                    onClick={() => removeProductUnit(index)}
                    aria-label="Hapus satuan"
                    className="flex h-10 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {productUnits.length > 0 && (
            <p className="mt-3 rounded-lg bg-violet-50 px-3 py-2 text-xs text-violet-700">
              Contoh: 1 Box = 100 Tablet. Angka konversi menentukan jumlah satuan dasar.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
