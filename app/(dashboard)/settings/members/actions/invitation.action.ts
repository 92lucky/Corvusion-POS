
"use server"

import { randomBytes, createHash } from "crypto"
import { getCurrentUser } from "@/app/lib/auth/current-user"

import { prisma } from "@/app/lib/prisma"
import { invitationSchema } from "../schemas/invitation.schema"
import { requireOwner } from "@/app/lib/auth/permission"

const MAX_ADMINS = 3
const INVITATION_HOURS = 24

export async function createInvitation(formData: unknown) {
  const currentUser = await requireOwner().catch(() => null)

  if (!currentUser) {
    return {
      success: false,
      message: "Hanya OWNER yang dapat mengundang karyawan",
    }
  }

  const parsed = invitationSchema.safeParse(formData)

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Email tidak valid",
    }
  }

  const email = parsed.data.email
  const businessId = currentUser.businessId!

  if (email === currentUser.email.toLowerCase()) {
    return {
      success: false,
      message: "Tidak dapat mengundang email sendiri",
    }
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      businessId: true,
    },
  })

  if (existingUser?.businessId) {
    return {
      success: false,
      message: "Email tersebut sudah terdaftar pada sebuah toko",
    }
  }

  const now = new Date()

  const existingInvitation = await prisma.businessInvitation.findFirst({
    where: {
      businessId,
      email,
      acceptedAt: null,
      expiresAt: { gt: now },
    },
  })

  if (existingInvitation) {
    return {
      success: false,
      message: "Undangan untuk email ini masih berlaku",
    }
  }

  const [adminCount, pendingCount] = await Promise.all([
    prisma.user.count({
      where: {
        businessId,
        role: "ADMIN",
      },
    }),
    prisma.businessInvitation.count({
      where: {
        businessId,
        acceptedAt: null,
        expiresAt: { gt: now },
      },
    }),
  ])

  if (adminCount + pendingCount >= MAX_ADMINS) {
    return {
      success: false,
      message: "Kuota maksimal 3 karyawan sudah penuh",
    }
  }

  const rawToken = randomBytes(32).toString("hex")

  const hashedToken = createHash("sha256")
    .update(rawToken)
    .digest("hex")

  const expiresAt = new Date(
    now.getTime() + INVITATION_HOURS * 60 * 60 * 1000
  )

  await prisma.businessInvitation.create({
    data: {
      businessId,
      email,
      token: hashedToken,
      expiresAt,
      invitedById: currentUser.id,
    },
  })

  const baseUrl = process.env.NEXTAUTH_URL

  if (!baseUrl) {
    throw new Error("NEXTAUTH_URL belum dikonfigurasi")
  }

  return {
    success: true,
    message: "Undangan berhasil dibuat",
    invitationUrl: `${baseUrl}/invite/${rawToken}`,
  }
}

export async function acceptInvitation(rawToken: string) {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    return {
      success: false,
      message: "Silakan login terlebih dahulu",
    }
  }

  if (!currentUser.emailVerified) {
    return {
      success: false,
      message: "Gunakan akun Google yang terverifikasi",
    }
  }

  if (currentUser.businessId) {
    return {
      success: false,
      message: "Akun sudah terhubung dengan toko lain",
    }
  }

  if (!rawToken || !/^[a-f0-9]{64}$/i.test(rawToken)) {
    return {
      success: false,
      message: "Token undangan tidak valid",
    }
  }

  const token = createHash("sha256")
    .update(rawToken)
    .digest("hex")

  const now = new Date()

  try {
    return await prisma.$transaction(
      async (tx) => {
        const invitation = await tx.businessInvitation.findFirst({
          where: {
            token,
            acceptedAt: null,
            expiresAt: { gt: now },
          },
        })

        if (!invitation) {
          return {
            success: false,
            message: "Undangan tidak valid atau sudah kedaluwarsa",
          }
        }

        if (
          invitation.email.toLowerCase() !==
          currentUser.email.toLowerCase()
        ) {
          return {
            success: false,
            message: "Email Google tidak cocok dengan undangan",
          }
        }

        const adminCount = await tx.user.count({
          where: {
            businessId: invitation.businessId,
            role: "ADMIN",
          },
        })

        if (adminCount >= MAX_ADMINS) {
          return {
            success: false,
            message: "Kuota karyawan toko sudah penuh",
          }
        }

        const userUpdate = await tx.user.updateMany({
          where: {
            id: currentUser.id,
            businessId: null,
          },
          data: {
            businessId: invitation.businessId,
            role: "ADMIN",
          },
        })

        if (userUpdate.count !== 1) {
          throw new Error("ACCOUNT_ALREADY_LINKED")
        }

        const invitationUpdate =
          await tx.businessInvitation.updateMany({
            where: {
              id: invitation.id,
              acceptedAt: null,
              expiresAt: { gt: now },
            },
            data: {
              acceptedAt: now,
            },
          })

        if (invitationUpdate.count !== 1) {
          throw new Error("INVITATION_ALREADY_USED")
        }

        return {
          success: true,
          message: "Berhasil bergabung dengan toko",
        }
      },
      {
        isolationLevel: "Serializable",
      }
    )
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "ACCOUNT_ALREADY_LINKED"
    ) {
      return {
        success: false,
        message: "Akun sudah terhubung dengan toko lain",
      }
    }

    if (
      error instanceof Error &&
      error.message === "INVITATION_ALREADY_USED"
    ) {
      return {
        success: false,
        message: "Undangan sudah digunakan",
      }
    }

    console.error("Accept invitation error:", error)

    return {
      success: false,
      message: "Gagal menerima undangan",
    }
  }
}
