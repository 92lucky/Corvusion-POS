
"use server"


import { prisma } from "@/app/lib/prisma"
import { PaymentMethod } from "@/app/generated/prisma/client"
import {
  purchaseSchema,
  type PurchaseInput,
} from "../schemas/purchase.schema"
import { requireOwner } from "@/app/lib/auth/permission"

export async function createPurchase(input: PurchaseInput) {
  const user = await requireOwner()
  const businessId = user.businessId!
  const data = purchaseSchema.parse(input)

  return prisma.$transaction(async (tx) => {
    const existingPurchase = await tx.purchase.findFirst({
      where: {
        businessId,
        invoiceNumber: data.invoiceNumber,
      },
      select: { id: true },
    })

    if (existingPurchase) {
      throw new Error(
        `Nomor invoice ${data.invoiceNumber} sudah digunakan`
      )
    }

    const items = await Promise.all(
      data.items.map(async (item) => {
        const product = await tx.product.findFirst({
          where: {
            id: item.productId,
            businessId,
          },
          include: {
            unit: true,
            productUnits: {
              where: {
                unitId: item.unitId,
              },
              include: {
                unit: true,
              },
            },
          },
        })

        if (!product) {
          throw new Error("Produk tidak ditemukan")
        }

        if (!product.unit || !product.unitId) {
          throw new Error(
            `Satuan dasar produk ${product.name} belum diatur`
          )
        }

        let conversionFactor = 1
        let purchaseUnitName = product.unit.name

        if (item.unitId !== product.unitId) {
          const alternativeUnit = product.productUnits[0]

          if (!alternativeUnit) {
            throw new Error(
              `Satuan pembelian produk ${product.name} tidak valid`
            )
          }

          conversionFactor = alternativeUnit.conversionFactor
          purchaseUnitName = alternativeUnit.unit.name
        }

        return {
          ...item,
          purchaseUnitName,
          conversionFactor,
          stockQuantity: item.quantity * conversionFactor,
          subtotal: item.quantity * item.purchasePrice,
        }
      })
    )

    const subtotal = items.reduce(
      (sum, item) => sum + item.subtotal,
      0
    )

    const total = subtotal - data.discount + data.tax

    const purchase = await tx.purchase.create({
      data: {
        businessId,
        supplierId: data.supplierId || null,
        invoiceNumber: data.invoiceNumber,
        purchaseDate: data.purchaseDate
          ? new Date(data.purchaseDate)
          : new Date(),
        paymentMethod: data.paymentMethod as PaymentMethod,
        subtotal,
        discount: data.discount,
        tax: data.tax,
        total,
        notes: data.notes || null,
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            purchasePrice: item.purchasePrice,
            subtotal: item.subtotal,
            purchaseUnitName: item.purchaseUnitName,
            conversionFactor: item.conversionFactor,
          })),
        },
      },
      include: {
        items: true,
      },
    })

    for (const item of items) {
      await tx.product.update({
        where: {
          id: item.productId,
        },
        data: {
          stock: {
            increment: item.stockQuantity,
          },
        },
      })
    }

    return purchase
  })
}
