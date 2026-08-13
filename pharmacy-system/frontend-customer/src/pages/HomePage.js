import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const categories = [
    { id: 'OTC', name: 'أدوية بدون روشتة', icon: '💊' },
    { id: 'prescription', name: 'أدوية بروشتة', icon: '📋' },
    { id: 'cosmetics', name: 'مستحضرات تجميل', icon: '💄' },
    { id: 'skincare', name: 'عناية بالبشرة', icon: '✨' },
    { id: 'supplements', name: 'مكملات غذائية', icon: '💪' },
    { id: 'baby_care', name: 'رعاية أطفال', icon: '👶' },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-l from-emerald-600 to-emerald-500 text-white rounded-2xl p-8 md:p-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            صيدليتي - رعاية صحية بين يديك
          </h1>
          <p className="text-lg mb-6 opacity-90">
            اطلب أدويتك ومستحضراتك الصحية بسهولة من منزلك. توصيل سريع وخدمة موثوقة على مدار الساعة.
          </p>
          <div className="flex gap-4">
            <Link to="/products" className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-bold hover:bg-emerald-50 transition">
              تسوق الآن
            </Link>
            <Link to="/prescription" className="border-2 border-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-emerald-600 transition">
              رفع روشتة
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">تصفح حسب التصنيف</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center group"
            >
              <div className="text-4xl mb-2">{category.icon}</div>
              <h3 className="font-semibold text-gray-700 group-hover:text-emerald-600">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white rounded-2xl p-8 shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">لماذا تختار صيدليتي؟</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="font-bold text-lg mb-2">توصيل سريع</h3>
            <p className="text-gray-600">توصيل خلال 24 ساعة لجميع المناطق</p>
          </div>
          <div className="text-center p-4">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="font-bold text-lg mb-2">منتجات أصلية</h3>
            <p className="text-gray-600">جميع المنتجات مرخصة ومضمونة</p>
          </div>
          <div className="text-center p-4">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="font-bold text-lg mb-2">دفع آمن</h3>
            <p className="text-gray-600">خيارات دفع متعددة وآمنة</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
