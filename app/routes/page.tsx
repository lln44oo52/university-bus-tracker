// المسار: app/routes/page.tsx

export default function RoutesPage() {
  const busRoutes = [
    { id: 1, name: "كلية الهندسة - السكن الجامعي", path: "المكتبة، المجمع الطبي، البوابة الشرقية", status: "مباشر الآن", color: "bg-primary-container" },
    { id: 4, name: "مبنى النشاط - المجمع الرياضي", path: "الكافتيريا، المسرح، المواقف الغربية", status: "يصل خلال ١٢ دقيقة", color: "bg-secondary-container" },
    { id: 7, name: "البوابة الرئيسية - كليات العلوم", path: "مركز الحاسب، القاعة الكبرى، مبنى التسجيل", status: "متوقف مؤقتاً", color: "bg-primary-container" },
    { id: 12, name: "السكن (ب) - كليات اللغات", path: "المطعم الأكاديمي، الصالة الثقافية، نادي الخريجين", status: "مزدحم قليلاً", color: "bg-secondary-container" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-right">
      
      {/* عنوان الصفحة */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-2">إدارة الخطوط والإشعارات</h1>
        <p className="text-gray-500">تتبع رحلاتك الأكاديمية بكل سهولة ودقة</p>
      </div>

      <div className="flex flex-col lg:flex-row-reverse gap-10">
        
        {/* القسم الرئيسي: قائمة الخطوط */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row-reverse justify-between items-center mb-8 gap-4">
            <h2 className="text-xl font-bold">جميع خطوط الباصات المتاحة</h2>
            <div className="relative w-full md:w-72">
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
              <input 
                className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary text-sm" 
                placeholder="ابحث عن خط أو وجهة..." 
                type="text"
              />
            </div>
          </div>

          {/* شبكة الخطوط */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {busRoutes.map((route) => (
              <div key={route.id} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-2 h-full ${route.color}`}></div>
                <div className="flex flex-row-reverse justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-gray-100 rounded-lg font-bold text-xs">خط {route.id}</span>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="text-xs font-bold">{route.status}</span>
                    <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>circle</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2">{route.name}</h3>
                <p className="text-sm text-gray-500 mb-6">يمر عبر: {route.path}</p>
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-bold hover:opacity-90 transition-all">
                  <span className="material-symbols-outlined text-lg">notifications</span>
                  إدارة الإشعار
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* الجانب الأيسر: الإشعارات النشطة */}
        <aside className="w-full lg:w-80">
          <div className="bg-surface-container-low border border-gray-100 rounded-2xl p-6 sticky top-28">
            <div className="flex items-center justify-end gap-2 mb-6 text-primary font-bold">
              <span>إشعاراتي النشطة</span>
              <span className="material-symbols-outlined">notifications_active</span>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-gray-100 flex flex-row-reverse justify-between items-center">
                <div className="text-right">
                  <p className="font-bold text-primary text-sm">خط ١</p>
                  <p className="text-xs text-gray-500">قبل ٥ دقائق</p>
                </div>
                <button className="text-error hover:bg-error-container/20 p-2 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-xl">delete</span>
                </button>
              </div>

              <div className="pt-4 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-400">يتم التنبيه بناءً على موقع الباص الحي.</p>
              </div>
            </div>
          </div>
        </aside>

      </div>

    </div>
  );
}