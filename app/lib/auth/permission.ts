import { getCurrentUser } from "./current-user"

export async function requireOwner() {
  const user = await getCurrentUser()

  if (!user || user.role !== "OWNER" || !user.businessId) {
    throw new Error("Akses hanya untuk OWNER")
  }

  return user
}

export async function requireAdmin() {
  const user = await getCurrentUser()

  if (!user || user.role !== "ADMIN" || !user.businessId) {
    throw new Error("Akses hanya untuk ADMIN")
  }

  return user
}

export async function requireStaff() {
  const user = await getCurrentUser()

  if (
    !user ||
    !user.businessId ||
    !["OWNER", "ADMIN"].includes(user.role)
  ) {
    throw new Error("Akses ditolak")
  }

  return user
}
