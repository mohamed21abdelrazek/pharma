import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>💊</span>
              <span>صيدليتي</span>
            </h3>
            <p className="text-gray-400 text-sm">
              نظام صيدلية إلكتروني متكامل يجمع بين إدارة الصيدلية الداخلية ومتجر إلكتروني لخدمة العملاء
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-emerald-400">الرئيسية</Link></li>
              <li><Link to="/products" className="hover:text-emerald-400">المنتجات</Link></li>
              <li><Link to="/prescription" className="hover:text-emerald-400">رفع روشتة</Link></li>
              <li><Link to="/orders" className="hover:text-emerald-400">تتبع الطلب</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-4">التصنيفات</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>أدوية بدون روشتة</li>
              <li>مستحضرات تجميل</li>
              <li>مكملات غذائية</li>
              <li>رعاية أطفال</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📞 19xxx - خط ساخن</li>
              <li>📧 info@pharmacy.com</li>
              <li>📍 العنوان الرئيسي</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>جميع الحقوق محفوظة © 2024 صيدليتي</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
