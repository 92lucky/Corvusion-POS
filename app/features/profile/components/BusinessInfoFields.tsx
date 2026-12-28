
"use client"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Props = {
  businessName: string
  selectedType: string
  selectedCategory: string
  onTypeChange: (value: string) => void
  onCategoryChange: (value: string) => void
}

const retailCategories = [
  { value: "KELONTONG", label: "Toko Kelontong" },
  { value: "SEMBAKO", label: "Toko Sembako" },
  { value: "MINIMARKET", label: "Minimarket" },
  { value: "KOSMETIK", label: "Toko Kosmetik" },
  { value: "ATK", label: "Toko ATK" },
  { value: "PLASTIK", label: "Toko Plastik" },
  { value: "PAKAIAN", label: "Toko Pakaian" },
  { value: "SEPATU", label: "Toko Sepatu" },
  { value: "ELEKTRONIK", label: "Toko Elektronik" },
  { value: "FROZEN_FOOD", label: "Frozen Food" },
  { value: "MAINAN", label: "Toko Mainan" },
  { value: "AKSESORIS_HP", label: "Aksesoris HP" },
  { value: "PERLENGKAPAN_RUMAH", label: "Perlengkapan Rumah Tangga" },
  { value: "OLEH_OLEH", label: "Toko Oleh-oleh" },
  { value: "LAINNYA", label: "Lainnya" },
]

export default function BusinessInfoFields({
  businessName,
  selectedType,
  selectedCategory,
  onTypeChange,
  onCategoryChange,
}: Props) {
  return (
    <>
      <div className="space-y-2">
        <label htmlFor="businessName" className="text-sm font-medium">
          Nama Toko
        </label>
        <Input
          id="businessName"
          name="businessName"
          type="text"
          required
          defaultValue={businessName}
          placeholder="Nama toko"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="businessType" className="text-sm font-medium">
          Jenis Usaha
        </label>
        <Select
          value={selectedType}
          onValueChange={(value) => onTypeChange(value ?? "")}
        >
          <SelectTrigger id="businessType">
            <SelectValue placeholder="Pilih jenis usaha" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="APOTEK">Apotek</SelectItem>
            <SelectItem value="RETAIL">Retail</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selectedType === "RETAIL" && (
        <div className="space-y-2">
          <label htmlFor="businessCategory" className="text-sm font-medium">
            Kategori Toko
          </label>
          <Select
            name="businessCategory"
            value={selectedCategory}
            onValueChange={(value) => onCategoryChange(value ?? "")}
            required
          >
            <SelectTrigger id="businessCategory">
              <SelectValue placeholder="Pilih kategori toko" />
            </SelectTrigger>
            <SelectContent>
              {retailCategories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {selectedType === "APOTEK" && (
        <input
          type="hidden"
          name="businessCategory"
          value="APOTEK"
        />
      )}
    </>
  )
}
