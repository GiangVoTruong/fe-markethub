/**
 * @file Routes Configuration
 * @description Cấu hình routes cho ứng dụng
 */

import { lazy } from 'react'

const HomePage = lazy(() => import('@/pages/Home/Home'))

export const routes = [
  {
    path: '/',
    element: <HomePage />,
    public: true,
  },
]
