import { useQuery } from '@tanstack/react-query'
import { homeService } from '../service/homeService'

export const useHome = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['home'],
    queryFn: async () => {
      const response = await homeService.getProducts()
      return response.data.slice(0, 8)
    },
  })
  return {
    data,
    isLoading,
    error,
  }
}
