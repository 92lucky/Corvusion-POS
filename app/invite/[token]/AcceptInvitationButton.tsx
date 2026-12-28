
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { acceptInvitation } from "@/app/(dashboard)/settings/members/actions/invitation.action"
import { Button } from "@/components/ui/button"

export default function AcceptInvitationButton({
  token,
}: {
  token: string
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  async function handleAccept() {
    setLoading(true)
    setError("")

    try {
      const result = await acceptInvitation(token)

      if (!result.success) {
        setError(result.message)
        return
      }

      router.push("/dashboard")
      router.refresh()
    } catch {
      setError("Terjadi kesalahan. Silakan coba kembali.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <Button
        className="w-full"
        onClick={handleAccept}
        disabled={loading}
      >
        {loading ? "Memproses..." : "Terima Undangan"}
      </Button>
    </div>
  )
}
