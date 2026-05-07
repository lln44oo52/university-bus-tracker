// /app/share/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ShareLocationPage() {
  const [isSharing, setIsSharing] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [busStatus, setBusStatus] = useState("متوفر مقاعد");

  const routes = [
    { id: "1", name: "خط 1: كلية الهندسة - السكن" },
    { id: "4", name: "خط 4: مبنى النشاط - المجمع الرياضي" },
    { id: "7", name: "خط 7: البوابة الرئيسية - كليات العلوم" },
    { id: "12", name: "خط 12: السكن (ب) - كليات اللغات" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-background text-right">
      <div className="max-w-2xl mx-auto">
        
        {/* رأس الصفحة */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-on-surface mb-2">شارك موقعك الآن</h1>
          <p className="text-gray-500">مشاركتك تساعد زملائك المنتظرين في الوصول لمواعيدهم</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 shadow-sm">
          
          {!isSharing ? (
            /* الحالة 1: قبل بدء المشاركة */
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-4">أنت الآن في أي باص؟</label>
                <div className="grid grid-cols-1 gap-3">
                  {routes.map((route) => (
                    <button
                      key={route.id}
                      onClick={() => setSelectedRoute(route.name)}
                      className={`p-4 rounded-2xl border-2 text-right transition-all ${
                        selectedRoute === route.name 
                        ? "border-primary bg-primary/5 text-primary" 
                        : "border-gray-50 bg-gray-50 hover:border-gray-200"
                      }`}
                    >
                      <span className="font-bold">{route.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-4">حالة الباص الحالية</label>
                <div className="flex flex-wrap gap-3 justify-end">
                  {["فارغ تقريباً", "متوفر مقاعد", "مزدحم قليلاً", "مزدحم جداً"].map((status) => (
                    <button
                      key={status}
                      onClick={() => setBusStatus(status)}
                      className={`px-6 py-2 rounded-full border text-xs font-bold transition-all ${
                        busStatus === status 
                        ? "bg-secondary-container text-white border-secondary-container" 
                        : "bg-white text-gray-500 border-gray-200"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                disabled={!selectedRoute}
                onClick={() => setIsSharing(true)}
                className="w-full bg-primary text-white font-bold py-5 rounded-3xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex justify-center items-center gap-3 disabled:opacity-30 disabled:grayscale"
              >
                بدء مشاركة الموقع الحي
                <span className="material-symbols-outlined">sensors</span>
              </button>
            </div>
          ) : (
            /* الحالة 2: أثناء المشاركة النشطة */
            <div className="text-center space-y-8 py-6">
              <div className="relative inline-block">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <span className="material-symbols-outlined text-green-600 text-5xl">directions_bus</span>
                </div>
                <div className="absolute inset-0 w-24 h-24 border-4 border-green-500 rounded-full animate-ping opacity-20"></div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-green-600">أنت تشارك موقعك الآن!</h2>
                <p className="text-gray-500">تم تحديدك كباص نشط على: <span className="font-bold text-on-surface">{selectedRoute}</span></p>
                <p className="text-xs text-gray-400">حالة الباص: {busStatus}</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl text-blue-700 text-sm">
                🎉 شكراً لك! بفضلك، زملائك في المحطات القادمة يعرفون متى سيصل الباص.
              </div>

              <button 
                onClick={() => setIsSharing(false)}
                className="w-full bg-error text-white font-bold py-4 rounded-2xl shadow-lg shadow-error/20 hover:opacity-90 active:scale-95 transition-all flex justify-center items-center gap-2"
              >
                إيقاف المشاركة
                <span className="material-symbols-outlined">location_off</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}