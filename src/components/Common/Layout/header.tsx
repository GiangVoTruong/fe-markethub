import { ShoppingCart, Search, Heart, User } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'

export const Header = () => {
  const [cartCount] = useState(0)
  const [wishlistCount] = useState(0)
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to={ROUTES.HOME}>
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 leading-none m-0">
                MarketHub
              </h1>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center space-x-6">
              <Link
                to={ROUTES.HOME}
                className="text-gray-700 hover:text-purple-600 font-medium transition"
              >
                Trang chủ
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                className="text-gray-700 hover:text-purple-600 font-medium transition"
              >
                Sản phẩm
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                className="text-gray-700 hover:text-purple-600 font-medium transition"
              >
                Deal hot
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                className="text-gray-700 hover:text-purple-600 font-medium transition"
              >
                Thương hiệu
              </Link>
              <Link
                to="#"
                className="text-gray-700 hover:text-purple-600 font-medium transition"
              >
                Liên hệ
              </Link>
            </nav>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full px-4 py-2 pr-10 rounded-full border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
              />
              <Search
                className="absolute right-3 top-2.5 text-gray-400"
                size={20}
              />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="relative hover:text-purple-600 transition">
              <Heart size={24} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button className="relative hover:text-purple-600 transition">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="hover:text-purple-600 transition">
              <User size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
export default Header
