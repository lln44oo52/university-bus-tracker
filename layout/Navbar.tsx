// المسار: components/layout/Navbar.tsx

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all">
      <nav className="flex flex-row-reverse justify-between items-center px-6 md:px-12 py-4 w-full max-w-screen-2xl mx-auto text-right">
        
        {/* الشعار واسم الموقع - يوجه للرئيسية */}
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            directions_bus
          </span>
          <Link href="/" className="text-xl font-extrabold text-primary tracking-tight hover:opacity-80 transition-opacity">
            متتبع باصات الجامعة
          </Link>
        </div>

        {/* روابط التنقل الرئيسية */}
        <div className="hidden md:flex flex-row-reverse items-center gap-8">
          <Link href="/" className="text-gray-600 font-medium hover:text-primary text-sm transition-colors">
            الرئيسية
          </Link>
          <Link href="/how-it-works" className="text-gray-600 font-medium hover:text-primary text-sm transition-colors">
            كيف يعمل؟
          </Link>
          <Link href="/routes" className="text-gray-600 font-medium hover:text-primary text-sm transition-colors">
            الخطوط
          </Link>
          <Link href="/live-tracking" className="text-gray-600 font-medium hover:text-primary text-sm transition-colors">
            تتبع الباصات
          </Link>
        </div>

        {/* قسم الأزرار والمستخدم (الجهة اليسرى) */}
        <div className="flex flex-row-reverse items-center gap-4">
          
          {/* زر إنشاء حساب - يوجه لصفحة login */}
          <Link 
            href="/login" 
            className="bg-secondary-container text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all"
          >
            إنشاء حساب
          </Link>

          {/* زر تسجيل الدخول - يوجه لصفحة login */}
          <Link 
            href="/login" 
            className="hidden sm:block text-gray-600 font-medium text-sm hover:text-primary transition-colors active:scale-95"
          >
            تسجيل الدخول
          </Link>

          {/* فاصل بسيط */}
          <div className="h-6 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>

          {/* رابط الملف الشخصي (سارة أحمد) */}
          <Link 
            href="/profile" 
            className="flex flex-row-reverse items-center gap-2 text-primary font-bold border-b-2 border-primary pb-1 hover:opacity-80 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined">account_circle</span>
            <span className="hidden sm:inline">سارة أحمد</span>
          </Link>

          {/* زر التنبيهات */}
          <button className="material-symbols-outlined p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-all active:scale-90">
            notifications
          </button>
        </div>
        
      </nav>
    </header>
  );
}