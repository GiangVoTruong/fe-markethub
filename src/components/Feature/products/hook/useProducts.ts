import { useQuery } from '@tanstack/react-query'
import type { ProductListQueryParams } from '../dto/productList.dto'
import { productsService } from '../service/productsService'

export const useProducts = (params?: ProductListQueryParams) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products', params],
    queryFn: () => productsService.getProducts(params),
  })
  return { data, isLoading, error }
}
