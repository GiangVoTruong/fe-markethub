import { axiosInstance } from '@/lib/axios/axiosInstance'
import type { LoginDTO } from '../dto/login.dto'

export const loginService = {
  login: async (payload: LoginDTO) => {
    const response = await axiosInstance.post('/auth/login', payload)
    return response.data
  },
}
