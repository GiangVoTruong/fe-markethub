export interface ProductDetailDto {
  categoryId: string
  createdAt: string
  description: string
  discountPrice: number
  image: string | null
  isActive: boolean
  price: number
  productId: string
  productName: string
  sku: string
  stockQuantity: number
  updatedAt: string
  averageRating: number
  totalReviews: number
  totalSold: number
}

export interface ReviewDto {
  reviewId: string
  productId: string
  userId: string
  rating: number
  comment: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface OrderItemDto {
  orderId: string
  productId: string
  userId: string
  quantity: number
  totalPrice: number
  status: string
  createdAt: string
  updatedAt: string
}
