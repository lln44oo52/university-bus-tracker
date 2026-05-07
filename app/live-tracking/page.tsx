// /app/live-tracking/page.tsx
"use client";

import { useState } from "react";

export default function LiveTrackingPage() {
  // حالة لتخزين الخط المختار
  const [selectedRoute, setSelectedRoute] = useState("1");

  // بيانات "وهمية" تحاكي الواقع لكل خط
  const busesData: any = {
    "1": { name: "باص ١٠٤", road: "طريق الملك فهد", time: "٥ دقائق", status: "متوفر مقاعد", color: "bg-green-500" },
    "4": { name: "باص ٢١٨", road: "حي الصحافة", time: "١٢ دقيقة", status: "شبه ممتلئ", color: "bg-orange-400" },
    "7": { name: "باص ٠٩٢", road: "كلية الهندسة", time: "١٨ دقيقة", status: "متوفر مقاعد", color: "bg-green-500" },
    "12": { name: "باص ٣٠٥", road: "البوابة الرئيسية", time: "٣ دقائق", status: "مزدحم جداً", color: "bg-red-500" },
  };

  const currentBus = busesData[selectedRoute];

  return (
    <main className="flex h-screen pt-16 overflow-hidden bg-background">
      
      {/* 1. الخريطة (الجهة اليمنى في RTL) */}
      <section className="relative flex-1 bg-surface-container overflow-hidden order-1">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover grayscale opacity-50" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbk_Oe-qEQokompq43qSkaUPjgW8Cl8b1zzpdiGLDqWepkoHT5q-oocbxDYxmsfgnsy7qHabNLQjp1z3_tIRmApOQPIL4kpC7yrAXx0Mb1T99DYen84LyfYTZdctSk-QZKdLYzZrILwUAvaDnMlNOwwRxZlSsEMfl7uKPcKiegzVA0RO5dWcWxYNNuBG2C8vSZXckKF60KqKB_m_OwxYcJoXXIoznUVIgVaNyNuSekYBwQvZxdQvEidZwOhAV5j7W35XrWQHZyvkM" 
            alt="Map"
          />
          
          {/* أيقونة الباص المتحركة بناءً على الاختيار */}
          <div className="absolute top-[45%] left-[60%] z-30 transition-all duration-1000">
             <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-56 glass-card p-4 rounded-2xl shadow-xl border border-primary/20">
                <p className="font-bold text-primary text-sm text-right">{currentBus.name}</p>
                <p className="text-[10px] text-gray-500 text-right">{currentBus.road}</p>
                <div className="mt-2 flex justify-between items-center flex-row-reverse">
                  <span className="text-xs font-bold text-secondary">{currentBus.time}</span>
                  <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-600">{currentBus.status}</span>
                </div>
             </div>
             <div className="bg-secondary-container text-white p-3 rounded-full shadow-2xl border-2 border-white ring-4 ring-orange-200/50 animate-bounce-subtle">
                <span className="material-symbols-outlined text-xl">directions_bus</span>
             </div>
          </div>
        </div>

        {/* أزرار التحكم */}
        <div className="absolute bottom-10 right-6 flex flex-col gap-3 z-40">
          <button className="w-12 h-12 bg-white shadow-lg rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-50"><span className="material-symbols-outlined">add</span></button>
          <button className="w-12 h-12 bg-white shadow-lg rounded-xl flex items-center justify-center text-gray-700 hover:bg-gray-50"><span className="material-symbols-outlined">remove</span></button>
          <button className="w-12 h-12 bg-primary text-white shadow-lg rounded-xl flex items-center justify-center"><span className="material-symbols-outlined">my_location</span></button>
        </div>
      </section>

      {/* 2. لوحة التحكم الجانبية (الجهة اليسرى في RTL) */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col z-40 shadow-xl order-2">
        <div className="p-6 border-b border-gray-100 bg-surface-container-low text-right">
          <h2 className="text-xl font-bold text-primary mb-1 text-right">تتبع الباصات</h2>
          <p className="text-xs text-gray-500 mb-6 text-right">اختر الخط لمشاهدة الباصات النشطة</p>
          
          <select 
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="w-full p-3 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary text-right"
          >
            <option value="1">خط 1: كلية الهندسة</option>
            <option value="4">خط 4: المجمع الرياضي</option>
            <option value="7">خط 7: كليات العلوم</option>
            <option value="12">خط 12: كليات اللغات</option>
          </select>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 text-right">
          <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 px-2">معلومات الرحلة</h3>
          
          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 space-y-4">
            <div className="flex justify-between items-center flex-row-reverse">
              <span className="text-gray-500 text-xs">رقم الباص</span>
              <span className="font-bold text-primary">{currentBus.name}</span>
            </div>
            <div className="flex justify-between items-center flex-row-reverse">
              <span className="text-gray-500 text-xs">وقت الوصول</span>
              <span className="font-bold text-secondary">{currentBus.time}</span>
            </div>
            <div className="flex justify-between items-center flex-row-reverse">
              <span className="text-gray-500 text-xs">الحالة</span>
              <div className="flex items-center gap-1.5 flex-row-reverse">
                <span className={`w-2 h-2 rounded-full ${currentBus.color}`}></span>
                <span className="text-xs font-medium">{currentBus.status}</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
             <button className="w-full py-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 text-xs font-bold hover:border-primary hover:text-primary transition-all">
                + إضافة تنبيه لهذا الخط
             </button>
          </div>
        </div>

        <div className="p-4 bg-gray-50">
          <button className="w-full bg-primary py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all">
            <span className="material-symbols-outlined">refresh</span>
            تحديث الخريطة
          </button>
        </div>
      </aside>

    </main>
  );
}