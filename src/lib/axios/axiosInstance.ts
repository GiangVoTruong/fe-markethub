import axios, { type InternalAxiosRequestConfig } from 'axios'

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
})

const attachAuthToken = (config: InternalAxiosRequestConfig) => {
  try {
    const sessionToken = sessionStorage.getItem('accessToken')
    const localToken = localStorage.getItem('accessToken')
    const token = sessionToken ?? localToken
    if (!token) return config

    const headers = config.headers
    if (headers && typeof (headers as { set?: unknown }).set === 'function') {
      ;(headers as { set: (name: string, value: string) => void }).set(
        'Authorization',
        `Bearer ${token}`
      )
    } else {
      config.headers = {
        ...(headers ?? {}),
        Authorization: `Bearer ${token}`,
      } as InternalAxiosRequestConfig['headers']
    }
  } catch {
    // no-op
  }
  return config
}

// Attach Authorization header from session/local storage
axiosInstance.interceptors.request.use(attachAuthToken)

// Optional: basic 401 handling
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    if (error?.response?.status === 401) {
      // Token invalid/expired → clear and let caller handle redirect if needed
      try {
        sessionStorage.removeItem('accessToken')
      } catch {
        // no-op
      }
    }
    return Promise.reject(error)
  }
)
