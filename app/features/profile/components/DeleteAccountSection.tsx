
import { Button } from "@/components/ui/button"

type Props = {
  loading: boolean
  onDelete: () => void
}

export default function DeleteAccountSection({
  loading,
  onDelete,
}: Props) {
  return (
    <div className="mt-10">
      <div className="mb-3">
        <h2 className="text-sm font-semibold">
          Hapus Akun
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Menghapus akun akan menghapus seluruh data toko secara permanen.
        </p>
      </div>

      <Button
        type="button"
        variant="destructive"
        disabled={loading}
        onClick={onDelete}
      >
        Hapus Akun
      </Button>
    </div>
  )
}
