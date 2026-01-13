/**
 * @file Main Layout Component
 * @description Main layout wrapper với Header, Footer, Sidebar
 */

import React from 'react'
import { Header } from './Header/Header'
import { Footer } from './Footer/Footer'

// 1. Types/Interfaces
interface MainLayoutProps {
  children: React.ReactNode
  showHeader?: boolean
  showFooter?: boolean
  showSidebar?: boolean
  containerClassName?: string
}

// 2. Component
export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  showHeader = true,
  showFooter = true,
  showSidebar = false,
  containerClassName = '',
}) => {
  // 3. Hooks
  // (No hooks needed for this component)

  // 4. Functions
  // (No functions needed for this component)

  // 5. Render
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {showHeader && <Header />}
      <div className="flex flex-1">
        {showSidebar && (
          <aside className="hidden lg:block w-64 bg-white border-r border-gray-200">
            {/* Sidebar content */}
          </aside>
        )}
        <main className={`flex-1 ${containerClassName}`}>{children}</main>
      </div>
      {showFooter && <Footer />}
    </div>
  )
}
