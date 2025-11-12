import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { useState } from 'react'
import { useHome } from '../hook/useHome'
import type { HomeDTO } from '../dto/home.dto'
import { useNavigate } from 'react-router-dom'

export const HomeComponent = () => {
  const banners = [
    {
      title: 'Summer Sale',
      subtitle: 'Up to 50% Off',
      bg: 'from-orange-400 to-pink-500',
    },
    {
      title: 'New Arrivals',
      subtitle: 'Fresh Collection',
      bg: 'from-blue-400 to-purple-500',
    },
    {
      title: 'Free Shipping',
      subtitle: 'Orders Over 500K',
      bg: 'from-green-400 to-teal-500',
    },
  ]
  const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 1, name: 'Điện tử' },
    { id: 2, name: 'Thời trang' },
    { id: 3, name: 'Nhà & Đời sống' },
    { id: 4, name: 'Thể thao' },
    { id: 5, name: 'Làm đẹp' },
  ]

  const [currentBanner, setCurrentBanner] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string | number>(
    'all'
  )
  const { data, isLoading, error } = useHome()

  const filteredProducts = (data || []).filter((product: HomeDTO) => {
    if (selectedCategory === 'all') {
      return true
    }
    return product.categoryId === selectedCategory
  })

  const navigate = useNavigate()

  return (
    <>
      {/* Banner Carousel */}
      <div className="relative max-w-7xl mx-auto px-4 mt-6">
        <div className="relative h-64 rounded-2xl overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-r ${banners[currentBanner].bg} flex items-center justify-center text-white transition-all duration-500`}
          >
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-2">
                {banners[currentBanner].title}
              </h2>
              <p className="text-xl">{banners[currentBanner].subtitle}</p>
              <button
                className="mt-6 px-8 py-3 bg-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                style={{ color: '#000000' }}
              >
                Mua Ngay
              </button>
            </div>
          </div>
          <button
            onClick={() =>
              setCurrentBanner(
                (currentBanner - 1 + banners.length) % banners.length
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() =>
              setCurrentBanner((currentBanner + 1) % banners.length)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {categories.map(cat => {
            const isSelected = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-all ${
                  isSelected
                    ? 'bg-purple-600 !text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pb-12">
        <h2 className="text-2xl font-bold mb-6">Sản Phẩm Nổi Bật</h2>
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-600">Đang tải sản phẩm...</p>
          </div>
        )}
        {error && (
          <div className="text-center py-12">
            <p className="text-red-600">Có lỗi xảy ra khi tải sản phẩm</p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.length > 0
            ? filteredProducts.map((product: HomeDTO) => (
                <div
                  key={product.productId}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 overflow-hidden"
                  onClick={() => navigate(`/products/${product.productId}`)}
                >
                  <div className="relative">
                    <div className="h-48 flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition">
                      <Heart
                        size={20}
                        className="text-gray-600 hover:text-red-500"
                      />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">
                      {product.productName}
                    </h3>
                    <p className="text-purple-600 font-bold text-xl mb-4">
                      {typeof product.price === 'string'
                        ? parseFloat(product.price).toLocaleString('vi-VN')
                        : product.price.toLocaleString('vi-VN')}
                      đ
                    </p>
                    <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all">
                      Thêm vào giỏ
                    </button>
                  </div>
                </div>
              ))
            : !isLoading &&
              !error && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-600">
                    Không có sản phẩm nào trong danh mục này
                  </p>
                </div>
              )}
        </div>
      </div>
    </>
  )
}
