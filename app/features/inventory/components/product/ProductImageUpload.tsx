
"use client"

import { useState } from "react"
import {
  ImagePlus,
  Upload,
  X,
  Image as ImageIcon,
} from "lucide-react"

type Props = {
  imageUrl: string
  onImageChange: (url: string) => void
  onError: (message: string) => void
  onUploadingChange: (uploading: boolean) => void
  disabled?: boolean
}

export default function ProductImageUpload({
  imageUrl,
  onImageChange,
  onError,
  onUploadingChange,
  disabled = false,
}: Props) {
  const [uploading, setUploading] = useState(false)

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith("image/")) {
      onError("File harus berupa gambar")
      event.target.value = ""
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      onError("Ukuran gambar maksimal 5 MB")
      event.target.value = ""
      return
    }

    setUploading(true)
    onUploadingChange(true)
    onError("")

    try {
      const signatureResponse = await fetch(
        "/api/upload/product-image",
        { method: "POST" }
      )

      const signatureData = await signatureResponse.json()

      if (!signatureResponse.ok) {
        throw new Error(
          signatureData.message || "Gagal menyiapkan upload"
        )
      }

      const uploadData = new FormData()
      uploadData.append("file", file)
      uploadData.append("api_key", signatureData.apiKey)
      uploadData.append("timestamp", String(signatureData.timestamp))
      uploadData.append("folder", signatureData.folder)
      uploadData.append("public_id", signatureData.publicId)
      uploadData.append("signature", signatureData.signature)

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`,
        {
          method: "POST",
          body: uploadData,
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error?.message || "Upload gambar gagal"
        )
      }

      onImageChange(result.secure_url)
    } catch (error) {
      onError(
        error instanceof Error
          ? error.message
          : "Gagal upload gambar"
      )
    } finally {
      setUploading(false)
      onUploadingChange(false)
      event.target.value = ""
    }
  }

  function handleRemove() {
    onImageChange("")
  }

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-yellow-50 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <ImageIcon size={17} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Foto Produk
          </h3>
          <p className="text-xs text-slate-400">
            Gambar utama produk
          </p>
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* Image Preview */}
        <div className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {imageUrl ? (
            <>
              <img
                src={imageUrl}
                alt="Preview produk"
                className="h-full w-full object-contain p-3"
              />

              {!uploading && (
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={disabled}
                  aria-label="Hapus foto produk"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                >
                  <X size={15} />
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-300 shadow-sm">
                <ImagePlus size={28} strokeWidth={1.5} />
              </div>

              <div>
                <p className="text-sm font-medium text-slate-600">
                  Belum ada foto
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Tambahkan foto agar produk mudah dikenali.
                </p>
              </div>
            </div>
          )}

          {uploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/90">
              <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-violet-600 border-t-transparent" />
              <p className="text-xs font-medium text-slate-600">
                Mengupload gambar...
              </p>
            </div>
          )}
        </div>

        {/* Upload Button */}
        <label
          className={`flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 ${
            uploading || disabled
              ? "pointer-events-none opacity-50"
              : ""
          }`}
        >
          <Upload size={16} />
          {uploading
            ? "Mengupload..."
            : imageUrl
              ? "Ganti Foto"
              : "Pilih Foto"}

          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            disabled={uploading || disabled}
            className="hidden"
          />
        </label>

        {/* File Information */}
        <div className="rounded-lg bg-slate-50 px-3 py-2.5">
          <p className="text-xs font-medium text-slate-600">
            Format gambar
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            JPG, PNG, atau WebP. Ukuran maksimal 5 MB.
          </p>
        </div>
      </div>
    </section>
  )
}
