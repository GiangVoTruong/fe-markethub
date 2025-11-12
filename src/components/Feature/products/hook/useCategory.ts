import { useQuery } from '@tanstack/react-query'
import { productsService } from '../service/productsService'

export const useCategory = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['Categories'],
    queryFn: () => productsService.getCategories(),
  })

  return {
    categories: data || [],
    isLoading,
    error,
  }
}
