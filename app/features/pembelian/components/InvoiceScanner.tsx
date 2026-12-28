
"use client"

import { useEffect, useRef, useState } from "react"
import { createWorker } from "tesseract.js"

export default function InvoiceScanner() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const [stream, setStream] = useState<MediaStream | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const video = videoRef.current
    if (!video || !stream) return

    video.srcObject = stream

    video.onloadedmetadata = () => {
      video.play().catch(() => {
        setError("Gagal menampilkan kamera.")
      })
    }

    return () => {
      video.onloadedmetadata = null
      video.srcObject = null
    }
  }, [stream])

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [stream])

  // OCR untuk foto kamera maupun upload
  async function scanInvoice(file: File | Blob) {
    setLoading(true)
    setError("")
    setResult("")

    try {
      const worker = await createWorker("ind+eng")

      try {
        const { data } = await worker.recognize(file)

        if (!data.text.trim()) {
          throw new Error("Teks tidak ditemukan")
        }

        setResult(data.text)
      } finally {
        await worker.terminate()
      }
    } catch (err) {
      console.error("OCR error:", err)
      setError("Gagal membaca faktur. Gunakan gambar yang lebih jelas.")
    } finally {
      setLoading(false)
    }
  }

  // Opsi 1: buka kamera
  async function openCamera() {
    try {
      setError("")

      let camera: MediaStream

      try {
        camera = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { exact: "environment" } },
          audio: false,
        })
      } catch {
        camera = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        })
      }

      setStream(camera)
    } catch (err) {
      console.error(err)
      setError("Kamera gagal dibuka. Periksa izin kamera browser.")
    }
  }

  function closeCamera() {
    stream?.getTracks().forEach((track) => track.stop())
    setStream(null)
  }

  async function capturePhoto() {
    const video = videoRef.current

    if (!video || video.videoWidth === 0) {
      setError("Kamera belum siap.")
      return
    }

    const canvas = document.createElement("canvas")
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext("2d")

    if (!context) {
      setError("Gagal mengambil foto.")
      return
    }

    context.drawImage(video, 0, 0)

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/jpeg", 0.95)
    })

    if (!blob) {
      setError("Gagal membuat file foto.")
      return
    }

    closeCamera()
    await scanInvoice(blob)
  }

  // Opsi 2: upload foto dari galeri atau file
  async function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0]

    if (file) {
      await scanInvoice(file)
    }

    event.target.value = ""
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-900">
        Scan Faktur Apotek
      </h3>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {!stream ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={openCamera}
            disabled={loading}
            className="rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium text-white disabled:opacity-50"
          >
            Buka Kamera
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={loading}
            className="rounded-lg border border-violet-600 px-4 py-3 text-sm font-medium text-violet-600 disabled:opacity-50"
          >
            Upload Foto Faktur
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="block min-h-64 w-full rounded-lg bg-black object-contain"
          />

          <button
            type="button"
            onClick={capturePhoto}
            disabled={loading}
            className="w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-medium text-white disabled:opacity-50"
          >
            Ambil Foto dan Baca Faktur
          </button>

          <button
            type="button"
            onClick={closeCamera}
            className="w-full rounded-lg border px-4 py-2 text-sm"
          >
            Tutup Kamera
          </button>
        </div>
      )}

      {loading && (
        <p className="text-sm text-violet-600">
          Sedang membaca faktur, mohon tunggu...
        </p>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {result && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">Hasil OCR</p>
          <textarea
            readOnly
            value={result}
            rows={12}
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>
      )}
    </div>
  )
}
