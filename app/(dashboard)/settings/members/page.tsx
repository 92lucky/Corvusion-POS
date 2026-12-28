
import { requireOwner } from "@/app/lib/auth/permission"
import { prisma } from "@/app/lib/prisma"
import MemberManagement from "./components/MemberManagement"

export default async function MembersPage() {
  const owner = await requireOwner()
  const businessId = owner.businessId!

  const now = new Date()

  const [admins, invitations] = await Promise.all([
    prisma.user.findMany({
      where: {
        businessId,
        role: "ADMIN",
      },
      select: {
        id: true,
        email: true,
      },
    }),
    prisma.businessInvitation.findMany({
      where: {
        businessId,
        acceptedAt: null,
        expiresAt: { gt: now },
      },
      select: {
        id: true,
        email: true,
        expiresAt: true,
      },
      orderBy: {
        expiresAt: "asc",
      },
    }),
  ])

  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Manajemen Pengguna</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kelola karyawan yang memiliki akses ke toko.
        </p>
      </div>

      <MemberManagement
        admins={admins}
        invitations={invitations.map((item) => ({
          ...item,
          expiresAt: item.expiresAt.toISOString(),
        }))}
      />
    </main>
  )
}
