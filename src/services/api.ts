/**
 * API service - Xử lý các request đến backend
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/'
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 10000

interface RequestOptions extends RequestInit {
  timeout?: number
}

/**
 * Fetch với timeout
 */
async function fetchWithTimeout(
  url: string,
  options: RequestOptions = {}
): Promise<Response> {
  const controller = new AbortController()
  const timeoutId = setTimeout(
    () => controller.abort(),
    options.timeout || API_TIMEOUT
  )

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)
    throw error
  }
}

/**
 * API client
 */
export const api = {
  get: async <T>(endpoint: string, options?: RequestOptions): Promise<T> => {
    const response = await fetchWithTimeout(`${API_URL}${endpoint}`, {
      ...options,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  },

  post: async <T>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> => {
    const response = await fetchWithTimeout(`${API_URL}${endpoint}`, {
      ...options,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: data ? JSON.stringify(data) : undefined,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  },

  put: async <T>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> => {
    const response = await fetchWithTimeout(`${API_URL}${endpoint}`, {
      ...options,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: data ? JSON.stringify(data) : undefined,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  },

  delete: async <T>(endpoint: string, options?: RequestOptions): Promise<T> => {
    const response = await fetchWithTimeout(`${API_URL}${endpoint}`, {
      ...options,
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  },
}
