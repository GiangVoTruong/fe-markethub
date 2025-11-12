import type { RouteObject } from 'react-router-dom'
import Layout from '../components/Common/Layout/Layout'
import { HomePage, ProductDetailPage, ProductPage } from '../pages'
import { ROUTES } from '../constants/routes'
import { CartPage } from '@/pages/CartPage'
import { LoginPage } from '@/pages/loginPage'

/**
 * Application routes configuration
 * Tất cả routes được định nghĩa ở đây để dễ quản lý và maintain
 */
export const routesConfig: RouteObject[] = [
  {
    path: ROUTES.HOME,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTES.PRODUCTS,
        element: <ProductPage />,
      },

      {
        path: ROUTES.PRODUCT_DETAIL,
        element: <ProductDetailPage />,
      },
      // Thêm các routes khác ở đây:
      {
        path: ROUTES.CART,
        element: <CartPage />,
      },
      {
        path: ROUTES.LOGIN,
        element: <LoginPage />,
      },
    ],
  },
]
