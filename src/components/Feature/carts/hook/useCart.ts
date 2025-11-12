import { useQuery } from '@tanstack/react-query'
import { cartsService } from '../service/cartsService'

export const useCart = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['carts'],
    queryFn: () => cartsService.getCarts(),
    select: data => data.data,
  })
  return { carts: data, isLoading, error }
}
