
"use server"


import { requireOwner, requireStaff } from "@/app/lib/auth/permission"
import { prisma } from "@/app/lib/prisma"

type UnitInput = {
  name: string
  symbol?: string
}

export async function createUnit(input: UnitInput) {
  const user = await requireStaff()

  const name = input.name.trim()
  const symbol = input.symbol?.trim() || null

  if (!name) {
    throw new Error("Nama satuan wajib diisi")
  }

  const existing = await prisma.unit.findFirst({
    where: {
      businessId: user.businessId!,
      name,
    },
  })

  if (existing) {
    throw new Error("Satuan sudah ada")
  }

  return prisma.unit.create({
    data: {
      businessId: user.businessId!,
      name,
      symbol,
    },
  })
}

export async function updateUnit(
  id: string,
  input: UnitInput
) {
  const user = await requireStaff()

  const name = input.name.trim()
  const symbol = input.symbol?.trim() || null

  if (!name) {
    throw new Error("Nama satuan wajib diisi")
  }

  const existing = await prisma.unit.findFirst({
    where: {
      businessId: user.businessId!,
      name,
      NOT: { id },
    },
  })

  if (existing) {
    throw new Error("Satuan sudah ada")
  }

  const result = await prisma.unit.updateMany({
    where: {
      id,
      businessId: user.businessId!,
    },
    data: {
      name,
      symbol,
    },
  })

  if (result.count !== 1) {
    throw new Error("Satuan tidak ditemukan")
  }

  return result
}

export async function deleteUnit(id: string) {
  const user = await requireOwner()

  const result = await prisma.unit.deleteMany({
    where: {
      id,
      businessId: user.businessId!,
    },
  })

  if (result.count !== 1) {
    throw new Error("Satuan tidak ditemukan")
  }

  return result
}
