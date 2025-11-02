export interface CategoryDTO {
  categoryId: number
  categoryName: string
  description: string
  parentId: number | null
  createdAt: string
}

export interface HomeDTO {
  productId: number
  categoryId: number
  productName: string
  description: string
  price: string | number
  stockQuantity: number
  imageUrl: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  category?: CategoryDTO
}
