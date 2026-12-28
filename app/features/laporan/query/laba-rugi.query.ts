
import { prisma } from "@/app/lib/prisma"

export async function getProfitLossReport(
  businessId: string
) {
  const sales = await prisma.sale.findMany({
    where: {
      businessId,
      status: "COMPLETED",
    },
    include: {
      items: true,
    },
    orderBy: {
      saleDate: "desc",
    },
  })

  let omzet = 0
  let hpp = 0
  let discount = 0
  let tax = 0

  const monthlyData = new Map<
    string,
    {
      month: string
      netSales: number
      grossProfit: number
    }
  >()

  for (const sale of sales) {
    const subtotal = Number(sale.subtotal)
    const saleDiscount = Number(sale.discount)
    const netSale = subtotal - saleDiscount

    let saleHpp = 0

    omzet += subtotal
    discount += saleDiscount
    tax += Number(sale.tax)

    for (const item of sale.items) {
      saleHpp +=
        Number(item.purchasePrice) * item.quantity
    }

    hpp += saleHpp

    const date = new Date(sale.saleDate)
    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`

    const existing = monthlyData.get(monthKey)

    if (existing) {
      existing.netSales += netSale
      existing.grossProfit += netSale - saleHpp
    } else {
      monthlyData.set(monthKey, {
        month: monthKey,
        netSales: netSale,
        grossProfit: netSale - saleHpp,
      })
    }
  }

  const netSales = omzet - discount
  const grossProfit = netSales - hpp

  return {
    omzet,
    discount,
    tax,
    netSales,
    hpp,
    grossProfit,
    monthlyData: Array.from(monthlyData.values()).reverse(),
  }
}
