
"use client"

import CategoryForm from "../category/CategoryForm"

type Option = {
  id: string
  name: string
}

type Props = {
  name: string
  categoryId: string
  supplierId: string
  categories: Option[]
  suppliers: Option[]
  checking: boolean
  onNameChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSupplierChange: (value: string) => void
  onCategoryCreated: (category: Option) => void
}

const inputClass =
  "h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"

function Field({
  label,
  required = false,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="min-w-0 space-y-1.5 ">
      <label className="block text-xs font-semibold text-slate-600">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </label>
      {children}
    </div>
  )
}

export default function ProductBasicInfo({
  name,
  categoryId,
  supplierId,
  categories,
  suppliers,
  checking,
  onNameChange,
  onCategoryChange,
  onSupplierChange,
  onCategoryCreated,
}: Props) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-green-50 shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M16 3h5v5" />
            <path d="m10 14 11-11" />
          </svg>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Informasi Barang
          </h3>
          <p className="text-xs text-slate-400">
            Identitas dasar produk
          </p>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div className="max-w-xl">
          <Field label="Nama Barang" required>
            <div className="relative">
              <input
                name="name"
                required
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
                placeholder="Contoh: Paracetamol 500 mg"
                className={inputClass}
              />

              {checking && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-violet-600">
                  Mengecek...
                </span>
              )}
            </div>
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Kategori" required>
            <select
              name="categoryId"
              value={categoryId}
              onChange={(event) => onCategoryChange(event.target.value)}
              required
              className={inputClass}
            >
              <option value="">Pilih kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <CategoryFormWrapper onCreated={onCategoryCreated} />
          </Field>

          <Field label="Supplier">
            <select
              name="supplierId"
              value={supplierId}
              onChange={(event) => onSupplierChange(event.target.value)}
              className={inputClass}
            >
              <option value="">Pilih supplier (opsional)</option>
              {suppliers.map((supplier) => (
                <option key={supplier.id} value={supplier.id}>
                  {supplier.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>
    </section>
  )
}

function CategoryFormWrapper({
  onCreated,
}: {
  onCreated: (category: Option) => void
}) {
  return <CategoryForm onCreated={onCreated} />
}
