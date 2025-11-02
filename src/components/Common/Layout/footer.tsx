export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ShopHub</h3>
            <p className="text-gray-400">
              Nền tảng mua sắm trực tuyến hàng đầu Việt Nam
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Về chúng tôi</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Giới thiệu</li>
              <li>Tuyển dụng</li>
              <li>Điều khoản</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Trung tâm trợ giúp</li>
              <li>Thanh toán</li>
              <li>Vận chuyển</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@shophub.vn</li>
              <li>Hotline: 1900 1234</li>
              <li>8:00 - 22:00 hàng ngày</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© 2025 ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
