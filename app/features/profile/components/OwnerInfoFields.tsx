
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type Props = {
  role: "OWNER" | "ADMIN"
  ownerName: string
  phone: string
  address: string
}

export default function OwnerInfoFields({
  role,
  ownerName,
  phone,
  address,
}: Props) {
  return (
    <>
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Role Pengguna
        </label>
        <p className="rounded-md border bg-muted px-3 py-2 text-sm font-semibold">
          {role}
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="ownerName" className="text-sm font-medium">
          Nama Pemilik
        </label>
        <Input
          id="ownerName"
          name="ownerName"
          type="text"
          defaultValue={ownerName}
          placeholder="Nama pemilik"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="phone" className="text-sm font-medium">
          Nomor Telepon
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          defaultValue={phone}
          placeholder="08xxxxxxxxxx"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="address" className="text-sm font-medium">
          Alamat
        </label>
        <Textarea
          id="address"
          name="address"
          rows={4}
          defaultValue={address}
          placeholder="Alamat toko"
          className="resize-none"
        />
      </div>
    </>
  )
}
