import { axiosInstance } from '@/lib/axios/axiosInstance'
import type { ProductListQueryParams } from '../dto/productList.dto'

export const productsService = {
  getProducts: async (params?: ProductListQueryParams) => {
    const response = await axiosInstance.get('/products', {
      params,
    })
    return response.data
  },

  getProductsRelated: async (id: string) => {
    const response = await axiosInstance.get(`/products/related/${id}`)
    return response.data
  },

  getProductById: async (id: string) => {
    const response = await axiosInstance.get(`/products/${id}`)
    return response.data
  },

  getCategories: async () => {
    const response = await axiosInstance.get('/categories')
    return response.data
  },
}
