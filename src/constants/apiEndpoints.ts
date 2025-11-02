/**
 * API endpoints constants
 */
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',

  // Products
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id: string) => `/products/${id}`,
  PRODUCTS_BY_CATEGORY: (category: string) => `/products?category=${category}`,

  // Cart
  CART: '/cart',
  ADD_TO_CART: '/cart/add',
  REMOVE_FROM_CART: (id: string) => `/cart/${id}`,

  // Orders
  ORDERS: '/orders',
  ORDER_BY_ID: (id: string) => `/orders/${id}`,

  // User
  PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile',
} as const
