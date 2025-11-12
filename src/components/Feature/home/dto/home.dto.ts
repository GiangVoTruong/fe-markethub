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
}
