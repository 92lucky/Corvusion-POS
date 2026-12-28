
import { z } from "zod"

export const invitationSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Format email tidak valid"),
})

export type InvitationInput = z.infer<typeof invitationSchema>
