
import { createHash } from "crypto"
import Link from "next/link"
import { getCurrentUser } from "@/app/lib/auth/current-user"
import { prisma } from "@/app/lib/prisma"
import AcceptInvitationButton from "./AcceptInvitationButton"

type Props = {
  params: Promise<{ token: string }>
}

export default async function InvitationPage({ params }: Props) {
  const { token: rawToken } = await params

  if (!/^[a-f0-9]{64}$/i.test(rawToken)) {
    return <InvitationMessage message="Link undangan tidak valid." />
  }

  const token = createHash("sha256")
    .update(rawToken)
    .digest("hex")

  const invitation = await prisma.businessInvitation.findFirst({
    where: {
      token,
      acceptedAt: null,
      expiresAt: { gt: new Date() },
    },
    include: {
      business: {
        select: { name: true },
      },
    },
  })

  if (!invitation) {
    return (
      <InvitationMessage message="Undangan tidak valid atau sudah kedaluwarsa." />
    )
  }

  const user = await getCurrentUser()

  if (!user) {
    const callbackUrl = `/invite/${rawToken}`

    return (
      <InvitationMessage
        message={`Kamu diundang bergabung ke ${invitation.business.name}. Silakan login menggunakan Google dengan email ${invitation.email}.`}
      >
        <Link
          href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
          className="inline-flex rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Login dengan Google
        </Link>
      </InvitationMessage>
    )
  }

  if (user.businessId) {
    return (
      <InvitationMessage message="Akun kamu sudah terhubung dengan toko lain." />
    )
  }

  if (user.email.toLowerCase() !== invitation.email.toLowerCase()) {
    return (
      <InvitationMessage
        message={`Undangan ini ditujukan untuk ${invitation.email}. Silakan gunakan akun Google yang sesuai.`}
      />
    )
  }

  return (
    <InvitationMessage
      message={`Kamu diundang bergabung ke ${invitation.business.name} sebagai ADMIN.`}
    >
      <AcceptInvitationButton token={rawToken} />
    </InvitationMessage>
  )
}

function InvitationMessage({
  message,
  children,
}: {
  message: string
  children?: React.ReactNode
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 p-5">
      <div className="w-full max-w-md rounded-xl border bg-background p-7 text-center shadow-sm">
        <h1 className="text-xl font-semibold">Undangan Corvusion</h1>

        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          {message}
        </p>

        <div className="mt-6">{children}</div>
      </div>
    </main>
  )
}
