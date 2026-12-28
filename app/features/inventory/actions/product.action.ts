
"use server"

import { getCurrentUser } from "@/app/lib/auth/current-user"

import { prisma } from "@/app/lib/prisma"
import {
  type ProductInput,
  productSchema,
} from "../schemas/product.schema"
import { requireOwner, requireStaff } from "@/app/lib/auth/permission"

async function validateProductUnits(
  businessId: string,
  unitId: string | undefined,
  productUnits: ProductInput["productUnits"]
) {
  if (productUnits.length > 0 && !unitId) {
    throw new Error("Pilih satuan dasar terlebih dahulu")
  }

  const alternativeIds = productUnits.map((item) => item.unitId)

  if (new Set(alternativeIds).size !== alternativeIds.length) {
    throw new Error("Satuan alternatif tidak boleh duplikat")
  }

  if (unitId && alternativeIds.includes(unitId)) {
    throw new Error("Satuan alternatif tidak boleh sama dengan satuan dasar")
  }

  const unitIds = [
    ...new Set([
      ...(unitId ? [unitId] : []),
      ...alternativeIds,
    ]),
  ]

  if (unitIds.length === 0) return

  const validUnits = await prisma.unit.findMany({
    where: {
      id: { in: unitIds },
      businessId,
    },
    select: { id: true },
  })

  if (validUnits.length !== unitIds.length) {
    throw new Error("Satuan tidak valid")
  }
}

export async function createProduct(input: ProductInput) {
  const user = await requireStaff()
  const data = productSchema.parse(input)

  await validateProductUnits(
    user.businessId!,
    data.unitId,
    data.productUnits
  )

  return prisma.product.create({
    data: {
      imageUrl: data.imageUrl || null,
      businessId: user.businessId!,
      name: data.name,
      barcode: data.barcode || null,
      categoryId: data.categoryId || null,
      supplierId: data.supplierId || null,
      unitId: data.unitId || null,
      purchasePrice: data.purchasePrice,
      sellingPrice: data.sellingPrice,
      stock: data.stock,
      minimumStock: data.minimumStock,
      expiredAt: data.expiredAt ? new Date(data.expiredAt) : null,
      dosage: data.dosage || null,
      volume: data.volume ?? null,
      weight: data.weight ?? null,
      notes: data.notes || null,
      productUnits: {
        create: data.productUnits.map((item) => ({
          unitId: item.unitId,
          conversionFactor: item.conversionFactor,
        })),
      },
    },
  })
}

export async function findExistingProduct(name: string) {
  const user = await requireStaff()

  return prisma.product.findFirst({
    where: {
      businessId: user.businessId!,
      isActive: true,
      name: {
        equals: name,
        mode: "insensitive",
      },
    },
    select: {
      id: true,
      name: true,
      barcode: true,
      imageUrl: true,
      categoryId: true,
      supplierId: true,
      unitId: true,
      purchasePrice: true,
      sellingPrice: true,
      stock: true,
      weight: true,
      expiredAt: true,
      dosage: true,
      volume: true,
      notes: true,
      productUnits: {
        include: { unit: true },
      },
    },
  })
}

export async function updateProduct(
  id: string,
  input: ProductInput
) {
  const user = await requireOwner()
  const data = productSchema.parse(input)

  const product = await prisma.product.findFirst({
    where: {
      id,
      businessId: user.businessId!,
    },
  })

  if (!product) {
    throw new Error("Produk tidak ditemukan")
  }

  await validateProductUnits(
    user.businessId!,
    data.unitId,
    data.productUnits
  )

  return prisma.$transaction(async (tx) => {
    return tx.product.update({
      where: { id: product.id },
      data: {
        name: data.name,
        imageUrl: data.imageUrl || null,
        barcode: data.barcode || null,
        categoryId: data.categoryId || null,
        supplierId: data.supplierId || null,
        unitId: data.unitId || null,
        purchasePrice: data.purchasePrice,
        sellingPrice: data.sellingPrice,
        stock: data.stock,
        minimumStock: data.minimumStock,
        expiredAt: data.expiredAt ? new Date(data.expiredAt) : null,
        dosage: data.dosage || null,
        volume: data.volume ?? null,
        weight: data.weight ?? null,
        notes: data.notes || null,
        productUnits: {
          deleteMany: {},
          create: data.productUnits.map((item) => ({
            unitId: item.unitId,
            conversionFactor: item.conversionFactor,
          })),
        },
      },
    })
  })
}

export async function deleteProduct(id: string) {
  const user = await requireOwner()

  const product = await prisma.product.findFirst({
    where: {
      id,
      businessId: user.businessId!,
    },
  })

  if (!product) {
    throw new Error("Produk tidak ditemukan")
  }

  return prisma.product.update({
    where: { id: product.id },
    data: { isActive: false },
  })
}
