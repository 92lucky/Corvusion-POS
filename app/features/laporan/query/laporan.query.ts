

import { requireStaff } from "@/app/lib/auth/permission"
import { prisma } from "@/app/lib/prisma"

export async function getSalesReport() {
  const user = await requireStaff()

  return prisma.sale.findMany({
    where: {
      businessId: user.businessId!,
    },
    include: {
      customer: true,
      cashier: true,
      items: {
        include: {
          product: {
            select: {
              id: true,
                name: true,
                barcode: true,
                purchasePrice: true,
            },
          },
        },
      },
    },
    orderBy: {
      saleDate: "desc",
    },
  })
}
