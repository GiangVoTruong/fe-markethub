import type { ProductListItemDto } from '../../products/dto/productList.dto'
import type { CartItemDto } from './cartItem.dto'

export interface CartDto {
  cartId: string
  userId: string
  productId: string
  product: ProductListItemDto
  cartItems: CartItemDto[]
}
