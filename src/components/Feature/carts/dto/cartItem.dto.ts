import type { ProductListItemDto } from '../../products/dto/productList.dto'

export interface CartItemDto {
  cartItemId: string
  productId: string
  product: ProductListItemDto
  quantity: number
}
