import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const isAuthenticated = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <nav className="bg-emerald-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            <span>💊</span>
            <span>صيدليتي</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 mx-8">
            <input
              type="text"
              placeholder="ابحث عن دواء أو منتج..."
              className="w-full px-4 py-2 rounded-r-lg text-gray-800 focus:outline-none"
            />
            <button className="bg-emerald-700 px-6 py-2 rounded-l-lg hover:bg-emerald-800">
              بحث
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-4">
            <Link to="/products" className="hover:text-emerald-200">
              المنتجات
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="hover:text-emerald-200">
                  حسابي
                </Link>
                <Link to="/orders" className="hover:text-emerald-200">
                  طلباتي
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-emerald-200">
                  تسجيل الدخول
                </Link>
                <Link to="/register" className="bg-white text-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-50">
                  جديد
                </Link>
              </>
            )}

            <Link to="/cart" className="relative hover:text-emerald-200">
              🛒
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>

        {/* Categories */}
        <div className="py-3 border-t border-emerald-500 flex gap-6 text-sm">
          <Link to="/products?category=OTC" className="hover:text-emerald-200">أدوية بدون روشتة</Link>
          <Link to="/products?category=prescription" className="hover:text-emerald-200">أدوية بروشتة</Link>
          <Link to="/products?category=cosmetics" className="hover:text-emerald-200">مستحضرات تجميل</Link>
          <Link to="/products?category=supplements" className="hover:text-emerald-200">مكملات غذائية</Link>
          <Link to="/products?category=baby_care" className="hover:text-emerald-200">رعاية أطفال</Link>
          <Link to="/prescription" className="hover:text-emerald-200 text-red-300">📄 رفع روشتة</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
