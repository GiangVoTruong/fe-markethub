/**
 * @file Footer Component
 * @description App footer với newsletter và các sections giống Bitis
 */

import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// 1. Types/Interfaces
// (No props needed for this component)

// 2. Component
export const Footer: React.FC = () => {
  // 3. Hooks
  const [email, setEmail] = useState('')
  const currentYear = new Date().getFullYear()

  // 4. Functions
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      // TODO: Handle newsletter subscription
      // Newsletter subscription logic will be implemented here
      setEmail('')
    }
  }

  // 5. Render
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      {/* Newsletter Section */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 lg:px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              SIGN UP FOR MARKETHUB EMAIL
            </h2>
            <p className="text-gray-600 mb-6">
              Be the first to know about the latest products, exclusives and
              offers from MarketHub
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium transition-colors"
              >
                SIGN UP
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 text-sm font-semibold mb-4 uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/store"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  FIND A STORE
                </Link>
              </li>
              <li>
                <a
                  href="#newsletter"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  SIGN UP FOR EMAIL
                </a>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  BECOME A MEMBER
                </Link>
              </li>
              <li>
                <Link
                  to="/feedback"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  SITE FEEDBACK
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Help */}
          <div>
            <h3 className="text-gray-900 text-sm font-semibold mb-4 uppercase">
              GET HELP
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/orders"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Order Status
                </Link>
              </li>
              <li>
                <Link
                  to="/delivery"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Delivery
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Returns
                </Link>
              </li>
              <li>
                <Link
                  to="/payment"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Payment Options
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* About MarketHub */}
          <div>
            <h3 className="text-gray-900 text-sm font-semibold mb-4 uppercase">
              ABOUT MARKETHUB
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/news"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  News
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/investors"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Investors
                </Link>
              </li>
            </ul>
          </div>

          {/* Footer Navigation */}
          <div>
            <h3 className="text-gray-900 text-sm font-semibold mb-4 uppercase">
              Shop
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/men"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Men
                </Link>
              </li>
              <li>
                <Link
                  to="/women"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Women
                </Link>
              </li>
              <li>
                <Link
                  to="/boys"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Boys
                </Link>
              </li>
              <li>
                <Link
                  to="/girls"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Girls
                </Link>
              </li>
              <li>
                <Link
                  to="/store"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Store
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Contact us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 text-center md:text-left">
              © {currentYear} MarketHub. All rights reserved.
            </p>
            <p className="text-sm text-gray-500 text-center md:text-right">
              Thiết kế website MarketHub
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
