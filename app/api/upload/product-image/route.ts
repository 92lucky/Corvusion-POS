
import { NextResponse } from "next/server"
import { v2 as cloudinary } from "cloudinary"
import { randomUUID } from "crypto"

import { getCurrentUser } from "@/app/lib/auth/current-user"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST() {
  try {
    const user = await getCurrentUser()

    if (!user?.businessId) {
      return NextResponse.json(
        { message: "Business tidak ditemukan" },
        { status: 401 }
      )
    }

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new Error("Konfigurasi Cloudinary belum lengkap")
    }

    // Verifikasi kredensial ke Cloudinary
    await cloudinary.api.ping()

    const timestamp = Math.floor(Date.now() / 1000)
    const folder = `corvusion/products/${user.businessId}`
    const publicId = randomUUID()

    const params = {
      folder,
      public_id: publicId,
      timestamp,
    }

    const signature = cloudinary.utils.api_sign_request(
      params,
      process.env.CLOUDINARY_API_SECRET
    )

    return NextResponse.json({
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      timestamp,
      folder,
      publicId,
      signature,
    })
  } catch (error) {
    console.error("Cloudinary upload preparation error:", error)

    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Gagal membuat signature upload",
      },
      { status: 500 }
    )
  }
}
