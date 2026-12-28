
import { getCurrentUser } from "@/app/lib/auth/current-user"
import { prisma } from "@/app/lib/prisma"

import {
  getProducts,
  getInventoryStats,
} from "@/app/features/inventory/query/inventory.query"

import {
  getProductFormData,
} from "@/app/features/inventory/query/product-form.query"
import InventoryPageContent from "@/app/features/inventory/components/view/InventoryPageContent"



export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{
    edit?: string
    create?: string
    search?: string
    categoryId?: string
    page?: string
  }>
}) {
  const user = await getCurrentUser()

  if (!user?.businessId) {
    return null
  }

  const params = await searchParams

  const search = params.search?.trim() || undefined
  const categoryId = params.categoryId || undefined

  const page = Math.max(Number(params.page) || 1, 1)

  const [
    productData,
    inventoryStats,
    formData,
    business,
  ] = await Promise.all([
    getProducts(user.businessId, search, categoryId, page),
    getInventoryStats(user.businessId),
    getProductFormData(user.businessId),
    prisma.business.findUnique({
      where: {
        id: user.businessId,
      },
      select: {
        type: true,
      },
    }),
  ])

  if (!business) {
    return null
  }

  const {
    products,
    totalPages,
  } = productData

  const editingProduct = params.edit
    ? products.find((product) => product.id === params.edit)
    : undefined

  const showForm = Boolean(params.create) || Boolean(editingProduct)

  return (
    <InventoryPageContent
      businessId={user.businessId}
      businessType={business.type}
      products={products}
      categories={formData.categories}
      suppliers={formData.suppliers}
      units={formData.units}
      totalProducts={inventoryStats.totalProducts}
      lowStock={inventoryStats.lowStock}
      outOfStock={inventoryStats.outOfStock}
      totalStockValue={inventoryStats.totalStockValue}
      page={page}
      totalPages={totalPages}
      showForm={showForm}
      editingProduct={editingProduct}
    />
  )
}
