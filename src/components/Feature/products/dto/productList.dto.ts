import type { FiltrationParams } from '@/dto'

export interface ProductListItemDto {
  productId: string
  productName: string
  price: number
  discountPrice: number
  image: string | null
  averageRating: number
  totalReviews: number
  totalSold: number
  categoryId: string
  categoryName: string
  stockQuantity: number
  description: string
}
export interface ProductListQueryParams extends FiltrationParams {
  categoryId?: string
  priceRange?: string
}
export interface ProductsListResponse {
  data: ProductListItemDto[]
  pagination: FiltrationParams
}
