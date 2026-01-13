/**
 * @file Header Component
 * @description App header với navigation menu dropdown giống Bitis
 */

import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// 1. Types/Interfaces
interface MenuItem {
  label: string
  path: string
  children?: MenuItem[]
}

// 2. Component
export const Header: React.FC = () => {
  // 3. Hooks
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  // 4. Menu data
  const menuItems: MenuItem[] = [
    {
      label: 'Men',
      path: '/men',
      children: [
        {
          label: 'Shoes (M)',
          path: '/men/shoes',
          children: [
            { label: 'All Shoes', path: '/men/shoes/all' },
            { label: 'Newest Sneakers', path: '/men/shoes/newest' },
            { label: 'Lifestyle', path: '/men/shoes/lifestyle' },
          ],
        },
        {
          label: 'Clothing (M)',
          path: '/men/clothing',
          children: [
            { label: 'All Clothing', path: '/men/clothing/all' },
            { label: 'Tops & T-Shirts', path: '/men/clothing/tops' },
            { label: 'Jerseys & Kits', path: '/men/clothing/jerseys' },
          ],
        },
        {
          label: 'Gear (M)',
          path: '/men/gear',
          children: [
            { label: 'Bags & Backpacks', path: '/men/gear/bags' },
            { label: 'Shorts', path: '/men/gear/shorts' },
            { label: 'Trousers & Tights', path: '/men/gear/trousers' },
          ],
        },
      ],
    },
    {
      label: 'Women',
      path: '/women',
      children: [
        {
          label: 'Shoes (W)',
          path: '/women/shoes',
          children: [
            { label: 'All Shoes', path: '/women/shoes/all' },
            { label: 'Newest Sneakers', path: '/women/shoes/newest' },
            { label: 'Lifestyle', path: '/women/shoes/lifestyle' },
          ],
        },
        {
          label: 'Clothing (M)',
          path: '/women/clothing',
          children: [
            { label: 'All Clothing', path: '/women/clothing/all' },
            { label: 'Tops & T-Shirts', path: '/women/clothing/tops' },
            { label: 'Jerseys & Kits', path: '/women/clothing/jerseys' },
          ],
        },
      ],
    },
    {
      label: 'Boys',
      path: '/boys',
      children: [
        {
          label: 'Shoes (B)',
          path: '/boys/shoes',
          children: [
            { label: 'All Shoes', path: '/boys/shoes/all' },
            { label: 'Newest Sneakers', path: '/boys/shoes/newest' },
            { label: 'Lifestyle', path: '/boys/shoes/lifestyle' },
          ],
        },
        {
          label: 'Clothing (B)',
          path: '/boys/clothing',
          children: [
            { label: 'All Clothing', path: '/boys/clothing/all' },
            { label: 'Tops & T-Shirts', path: '/boys/clothing/tops' },
            { label: 'Jerseys & Kits', path: '/boys/clothing/jerseys' },
          ],
        },
        {
          label: 'Gear (B)',
          path: '/boys/gear',
          children: [
            { label: 'Bags & Backpacks', path: '/boys/gear/bags' },
            { label: 'Shorts', path: '/boys/gear/shorts' },
            { label: 'Trousers & Tights', path: '/boys/gear/trousers' },
          ],
        },
      ],
    },
    {
      label: 'Girls',
      path: '/girls',
      children: [
        {
          label: 'Shoes (G)',
          path: '/girls/shoes',
          children: [
            { label: 'All Shoes', path: '/girls/shoes/all' },
            { label: 'Newest Sneakers', path: '/girls/shoes/newest' },
            { label: 'Lifestyle', path: '/girls/shoes/lifestyle' },
          ],
        },
        {
          label: 'Clothing (G)',
          path: '/girls/clothing',
          children: [
            { label: 'All Clothing', path: '/girls/clothing/all' },
            { label: 'Tops & T-Shirts', path: '/girls/clothing/tops' },
            { label: 'Jerseys & Kits', path: '/girls/clothing/jerseys' },
          ],
        },
        {
          label: 'Gear (G)',
          path: '/girls/gear',
          children: [
            { label: 'Bags & Backpacks', path: '/girls/gear/bags' },
            { label: 'Shorts', path: '/girls/gear/shorts' },
            { label: 'Trousers & Tights', path: '/girls/gear/trousers' },
          ],
        },
      ],
    },
    { label: 'Store', path: '/store' },
    { label: 'Contact us', path: '/contact' },
  ]

  // 5. Functions
  const handleMouseEnter = (label: string) => {
    setActiveMenu(label)
  }

  const handleMouseLeave = () => {
    setActiveMenu(null)
  }

  // 6. Render
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Main Header - All in one row */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              MarketHub
            </span>
          </Link>

          {/* Navigation Menu - Center */}
          <nav className="relative flex-1 hidden lg:block">
            <ul className="flex items-center justify-center gap-1">
              {menuItems.map(item => (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.children && handleMouseEnter(item.label)
                  }
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    to={item.path}
                    className="block px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gray-900 after:scale-x-0 after:transition-transform hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.children && activeMenu === item.label && (
                    <div className="absolute left-0 top-full bg-white border border-gray-200 shadow-lg min-w-[200px] py-2">
                      {item.children.map(child => (
                        <div key={child.label} className="group relative">
                          <Link
                            to={child.path}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                          >
                            {child.label}
                          </Link>

                          {/* Third Level Menu */}
                          {child.children && (
                            <div className="absolute left-full top-0 bg-white border border-gray-200 shadow-lg min-w-[180px] py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                              {child.children.map(grandChild => (
                                <Link
                                  key={grandChild.label}
                                  to={grandChild.path}
                                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                                >
                                  {grandChild.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Help */}
            <Link
              to="/help"
              className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors hidden md:block"
            >
              Help
            </Link>

            {/* Login */}
            <Link
              to="/login"
              className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Đăng nhập
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="absolute top-0 right-0 w-4 h-4 bg-gray-900 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <ul className="space-y-2">
              {menuItems.map(item => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="pl-4 mt-2 space-y-1">
                      {item.children.map(child => (
                        <li key={child.label}>
                          <Link
                            to={child.path}
                            className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                            onClick={() => setShowMobileMenu(false)}
                          >
                            {child.label}
                          </Link>
                          {child.children && (
                            <ul className="pl-4 mt-1 space-y-1">
                              {child.children.map(grandChild => (
                                <li key={grandChild.label}>
                                  <Link
                                    to={grandChild.path}
                                    className="block px-4 py-2 text-xs text-gray-500 hover:bg-gray-50 transition-colors"
                                    onClick={() => setShowMobileMenu(false)}
                                  >
                                    {grandChild.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
