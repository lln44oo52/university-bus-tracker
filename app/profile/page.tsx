// المسار: app/profile/page.tsx

export default function ProfilePage() {
  const badges = [
    { id: 1, name: "المساهم الذهبي", icon: "workspace_premium", color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200" },
    { id: 2, name: "صديق الجميع", icon: "groups", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" },
    { id: 3, name: "بطل المسار", icon: "bolt", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" },
  ];

  const stats = [
    { label: "مشاركة الموقع", value: "٣٠ مرة", icon: "share", color: "text-primary" },
    { label: "دقائق تم توفيرها للزملاء", value: "٢٠٠ دقيقة", icon: "timer", color: "text-secondary-container" },
    { label: "أكثر المسارات نشاطاً", value: "خط ٣", icon: "route", color: "text-green-600" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-right">
      
      <h1 className="text-3xl font-bold text-center mb-12">ملفي الشخصي ومساهماتي</h1>

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
        
        {/* العمود الأيمن: معلومات المستخدم (3 أعمدة) */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
            <div className="relative mb-6">
              {/* صورة رمزية للمستخدم */}
              <div className="w-32 h-32 rounded-full bg-surface-container flex items-center justify-center border-4 border-white shadow-inner overflow-hidden">
                <span className="material-symbols-outlined text-6xl text-gray-400">person</span>
              </div>
              <div className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
            </div>
            
            <h2 className="text-xl font-bold mb-1">سارة أحمد</h2>
            <p className="text-sm text-gray-500 mb-1">sara.a@university.edu</p>
            <p className="text-xs font-bold text-primary mb-8">معرف الطالب: ١٢٣٤٥٦٧</p>
            
            <button className="w-full bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all mb-4">
              <span className="material-symbols-outlined text-lg">edit</span>
              تعديل الملف الشخصي
            </button>
            <button className="w-full border-2 border-error text-error py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-error/5 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-lg">logout</span>
              تسجيل الخروج
            </button>
          </div>
        </aside>

        {/* العمود الأيسر: النقاط والأوسمة (7 أعمدة) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* كرت إجمالي النقاط */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-row-reverse items-center justify-between relative overflow-hidden">
            <div className="absolute -left-6 -top-6 text-secondary-container/10">
              <span className="material-symbols-outlined text-[160px]" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
            </div>
            <div className="z-10">
              <h3 className="text-lg font-bold mb-2">إجمالي النقاط</h3>
              <div className="flex items-baseline gap-2 flex-row-reverse">
                <span className="text-5xl font-black text-secondary-container">١,٥٢٠</span>
                <span className="font-bold text-secondary">نقطة</span>
              </div>
            </div>
            <div className="bg-secondary-container/10 p-6 rounded-2xl z-10">
              <span className="material-symbols-outlined text-secondary-container text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            </div>
          </div>

          {/* قسم الأوسمة والجوائز */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-8 flex items-center justify-end gap-2 text-primary">
              الأوسمة والجوائز
              <span className="material-symbols-outlined">military_tech</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {badges.map((badge) => (
                <div key={badge.id} className="flex flex-col items-center gap-3">
                  <div className={`w-20 h-20 rounded-full ${badge.bg} flex items-center justify-center border-2 ${badge.border} shadow-sm transition-transform hover:scale-110`}>
                    <span className={`material-symbols-outlined ${badge.color} text-4xl`} style={{ fontVariationSettings: "'FILL' 1" }}>{badge.icon}</span>
                  </div>
                  <span className="text-xs font-bold text-center">{badge.name}</span>
                </div>
              ))}
              {/* وسام مقفل للتحفيز */}
              <div className="flex flex-col items-center gap-3 opacity-40 grayscale">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300">
                  <span className="material-symbols-outlined text-gray-400 text-4xl">lock</span>
                </div>
                <span className="text-xs font-bold text-center">المسافر الخارق</span>
              </div>
            </div>
          </div>

          {/* إحصائيات المساهمة */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-8 flex items-center justify-end gap-2 text-primary">
              إحصائيات المساهمة
              <span className="material-symbols-outlined">analytics</span>
            </h3>
            <div className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-row-reverse items-center justify-between p-4 bg-surface-container-low rounded-2xl">
                  <div className="flex flex-row-reverse items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <span className={`material-symbols-outlined ${stat.color}`}>{stat.icon}</span>
                    </div>
                    <span className="font-medium">{stat.label}</span>
                  </div>
                  <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}