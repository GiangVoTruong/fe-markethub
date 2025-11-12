import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { productsService } from '../service/productsService'

export const useProductDetail = () => {
  const { id } = useParams()
  const { data, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsService.getProductById(id as string),
  })
  return { data, isLoading, error }
}
