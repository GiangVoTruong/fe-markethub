/**
 * @file App Router
 * @description Router chính của ứng dụng với BrowserRouter
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Suspense } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { Loading } from '@/components/common/Loading/Loading'
import { routes } from './routes.config'

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<Loading />}>
          <Routes>
            {routes.map(route => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  )
}
