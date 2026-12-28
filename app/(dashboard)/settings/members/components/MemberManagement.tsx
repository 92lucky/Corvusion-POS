
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createInvitation } from "../actions/invitation.action"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Props = {
  admins: {
    id: string
    email: string
  }[]
  invitations: {
    id: string
    email: string
    expiresAt: string
  }[]
}

export default function MemberManagement({
  admins,
  invitations,
}: Props) {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [invitationUrl, setInvitationUrl] = useState("")

  const slots = [
    ...admins.map((admin) => ({
      status: "Aktif",
      email: admin.email,
      expiresAt: null,
    })),
    ...invitations.map((invitation) => ({
      status: "Menunggu",
      email: invitation.email,
      expiresAt: invitation.expiresAt,
    })),
  ].slice(0, 3)

  async function handleInvite(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setLoading(true)
    setMessage("")
    setInvitationUrl("")

    try {
      const result = await createInvitation({ email })

      if (!result.success) {
        setMessage(result.message)
        return
      }

      setInvitationUrl(result.invitationUrl ?? "")
      setMessage(result.message)
      setEmail("")
      router.refresh()
    } catch {
      setMessage("Terjadi kesalahan. Silakan coba kembali.")
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(invitationUrl)
      setMessage("Link undangan berhasil disalin.")
    } catch {
      setMessage("Gagal menyalin link undangan.")
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border bg-background p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Daftar Karyawan</h2>
          <span className="text-xs text-muted-foreground">
            {admins.length}/3 aktif
          </span>
        </div>

        <div className="space-y-3">
          {[0, 1, 2].map((index) => {
            const member = slots[index]

            return (
              <div
                key={index}
                className="flex items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    Admin {index + 1}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {member?.email ?? "Belum ada karyawan"}
                  </p>
                  {member?.expiresAt && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Berlaku sampai{" "}
                      {new Date(member.expiresAt).toLocaleString("id-ID")}
                    </p>
                  )}
                </div>

                <span
                  className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium ${
                    member?.status === "Aktif"
                      ? "bg-green-100 text-green-700"
                      : member?.status === "Menunggu"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {member?.status ?? "Kosong"}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="rounded-xl border bg-background p-5">
        <h2 className="font-semibold">Undang Karyawan</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Masukkan email Google karyawan. Link undangan berlaku selama 24 jam.
        </p>

        <form onSubmit={handleInvite} className="mt-4 space-y-3">
          <Input
            type="email"
            placeholder="email@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading || slots.length >= 3}
          />

          <Button
            type="submit"
            className="w-full sm:w-auto"
            disabled={loading || slots.length >= 3}
          >
            {loading ? "Membuat undangan..." : "Buat Undangan"}
          </Button>
        </form>

        {message && (
          <p className="mt-3 text-sm text-muted-foreground">
            {message}
          </p>
        )}

        {invitationUrl && (
          <div className="mt-4 space-y-3 rounded-lg border bg-muted/30 p-4">
            <p className="text-sm font-medium">
              Link undangan berhasil dibuat
            </p>

            <p className="break-all text-xs text-muted-foreground">
              {invitationUrl}
            </p>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopy}
            >
              Salin Link Undangan
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
