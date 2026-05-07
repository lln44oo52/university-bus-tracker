// components/layout/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "الرئيسية", href: "/" },
    { name: "كيف يعمل؟", href: "/how-it-works" },
    { name: "الخطوط", href: "/routes" },
    { name: "تتبع الباصات", href: "/live-tracking" },
    { name: "شارك موقعك", href: "/share" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <nav className="flex flex-row-reverse justify-between items-center px-6 md:px-12 py-4 w-full max-w-screen-2xl mx-auto">
        
        {/* الشعار */}
        <div className="flex items-center gap-2 z-50">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            directions_bus
          </span>
          <Link href="/" className="text-xl font-extrabold text-primary tracking-tight">
            متتبع باصات الجامعة
          </Link>
        </div>

        {/* روابط الكمبيوتر (تختفي في الجوال) */}
        <div className="hidden md:flex flex-row-reverse items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-gray-600 font-medium hover:text-primary text-sm transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        {/* أزرار الحساب والجوال */}
        <div className="flex flex-row-reverse items-center gap-4">
          <Link href="/profile" className="hidden sm:flex flex-row-reverse items-center gap-2 text-primary font-bold border-b-2 border-primary pb-1 hover:opacity-80 transition-all">
            <span className="material-symbols-outlined">account_circle</span>
            <span className="text-sm">سارة أحمد</span>
          </Link>

          {/* زر المنيو للجوال */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-2 z-50"
          >
            <span className="material-symbols-outlined text-3xl">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* القائمة الجانبية للجوال (تظهر عند الضغط) */}
        {isOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col p-10 pt-24 text-right space-y-6 md:hidden animate-in fade-in slide-in-from-top-5 duration-300">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-gray-800 border-b border-gray-50 pb-4"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/profile" 
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-end gap-3 text-primary font-bold text-xl pt-4"
            >
              <span>الملف الشخصي</span>
              <span className="material-symbols-outlined text-3xl">account_circle</span>
            </Link>
          </div>
        )}
        
      </nav>
    </header>
  );
}