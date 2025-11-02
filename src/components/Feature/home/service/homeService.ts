import { axiosInstance } from '@/lib/axios/axiosInstance'

export const homeService = {
  getProducts: async () => {
    const response = await axiosInstance.get('/products')
    return response.data
  },
}
