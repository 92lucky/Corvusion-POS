
"use client"

import { useState } from "react"

import {
  completeProfile,
  deleteAccount,
} from "../actions/profile.action"

import BusinessInfoFields from "./BusinessInfoFields"
import OwnerInfoFields from "./OwnerInfoFields"
import DeleteAccountSection from "./DeleteAccountSection"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Props = {
  role: "OWNER" | "ADMIN"
  businessName: string
  businessType: string
  businessCategory?: string
  ownerName: string
  phone: string
  address: string
}

export default function ProfileForm({
  role,
  businessName,
  businessType,
  businessCategory,
  ownerName,
  phone,
  address,
}: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [selectedType, setSelectedType] = useState(businessType)
  const [selectedCategory, setSelectedCategory] = useState(
    businessCategory || (businessType === "APOTEK" ? "APOTEK" : "")
  )

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError("")

    try {
      await completeProfile({
        businessName: String(formData.get("businessName")),
        businessType: selectedType as "APOTEK" | "RETAIL",
        businessCategory: selectedCategory,
        ownerName: String(formData.get("ownerName") || ""),
        phone: String(formData.get("phone") || ""),
        address: String(formData.get("address") || ""),
      })
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Terjadi kesalahan"
      )
      setLoading(false)
    }
  }

  async function handleDeleteAccount() {
    const confirmed = window.confirm(
      "Yakin ingin menghapus akun dan seluruh data toko? Tindakan ini tidak dapat dibatalkan."
    )

    if (!confirmed) return

    setLoading(true)
    setError("")

    try {
      await deleteAccount()
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Gagal menghapus akun"
      )
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-6">
        <p className="text-sm font-medium text-violet-500">
          Pengaturan
        </p>

        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          Informasi Usaha
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Lengkapi informasi usaha untuk mulai menggunakan Corvusion.
        </p>
      </div>

      <form action={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Informasi Toko
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <BusinessInfoFields
              businessName={businessName}
              selectedType={selectedType}
              selectedCategory={selectedCategory}
              onTypeChange={(value) => {
                setSelectedType(value)
                setSelectedCategory(value)
              }}
              onCategoryChange={setSelectedCategory}
            />

            <OwnerInfoFields
              role={role}
              ownerName={ownerName}
              phone={phone}
              address={address}
            />

            {error && (
              <p className="text-sm text-destructive">
                {error}
              </p>
            )}
          </CardContent>

          <CardFooter className="justify-end border-t">
            <Button type="submit" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </Button>
          </CardFooter>
        </Card>
      </form>

      <DeleteAccountSection
        loading={loading}
        onDelete={handleDeleteAccount}
      />
    </div>
  )
}
