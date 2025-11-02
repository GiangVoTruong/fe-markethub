import { ShoppingCart, Search, Heart, User } from 'lucide-react'

export const Header = () => {

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span 
                className="text-2xl font-bold text-transparent bg-clip-text leading-none m-0"
                style={{ backgroundImage: 'linear-gradient(to right, rgb(147 51 234), rgb(219 39 119))' }}
              >
                MarketHub
              </span>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="w-full px-4 py-2 pr-10 rounded-full border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-6 gap-7">
              <button className="relative hover:text-purple-600 transition">
                <Heart size={24} />
              </button>
              <button className="relative hover:text-purple-600 transition">
                <ShoppingCart size={24} />
              </button>
              <button className="hover:text-purple-600 transition">
                <User size={24} />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="w-full px-4 py-2 pr-10 rounded-full border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
            </div>
          </div>
        </div>
      </header>
  )
}
export default Header
