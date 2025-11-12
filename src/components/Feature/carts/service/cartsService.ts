import { axiosInstance } from '@/lib/axios/axiosInstance'

export const cartsService = {
  getCarts: async () => {
    const response = await axiosInstance.get(`/carts`)
    return response.data
  },
}
