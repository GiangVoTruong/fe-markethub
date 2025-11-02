import type { RouteObject } from 'react-router-dom'
import Layout from '../components/Common/Layout/Layout'
import { HomePage, ProductPage } from '../pages'
import { ROUTES } from '../constants/routes'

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
      // Thêm các routes khác ở đây:
      // {
      //   path: ROUTES.CART,
      //   element: <CartPage />,
      // },
    ],
  },
]
