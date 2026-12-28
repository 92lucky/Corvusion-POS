
export type Option = {
  id: string
  name: string
  symbol?: string | null
}

export type ProductUnitOption = {
  unitId: string
  conversionFactor: number
  unit: Option
}

export type ProductUnit = {
  unitId: string
  conversionFactor: string
}

export type BusinessType =
  | "APOTEK"
  | "RETAIL"
  | "BANGUNAN"

export type ProductFormData = {
  name: string
  barcode: string
  categoryId: string
  supplierId: string
  unitId: string
  purchasePrice: string
  sellingPrice: string
  stock: string
  weight: string
  expiredAt: string
  dosage: string
  volume: string
  notes: string
}

export type ExistingProduct = {
  id: string
  name: string
  imageUrl?: string | null
  barcode: string | null
  categoryId: string | null
  supplierId: string | null
  unitId: string | null
  purchasePrice: unknown
  sellingPrice: unknown
  stock: number
  weight: unknown
  expiredAt: Date | null
  dosage: string | null
  volume: unknown
  notes: string | null
  productUnits: ProductUnitOption[]
}

export type Product = ExistingProduct
