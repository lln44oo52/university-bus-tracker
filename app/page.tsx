import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="pt-20">
      
      {/* 1. قسم الترحيب (Hero Section) */}
      <section className="hero-gradient min-h-[800px] flex items-center px-6 md:px-20 py-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* النصوص والأزرار (اليمين) */}
          <div className="order-1 lg:order-2 space-y-8 text-right">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>live_tv</span>
              <span className="text-xs font-bold">تتبع حي ومباشر</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              وداعاً لانتظار الباص! <br/>
              <span className="text-primary">تتبع رحلتك الجامعية بذكاء.</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-xl ml-auto">
              موقع تشاركي يساعدك على معرفة مكان باص جامعتك في الوقت الفعلي، ويقلل من وقت انتظارك الضائع في المحطات.
            </p>
            <div className="flex flex-wrap gap-4 justify-start flex-row-reverse">
       <Link href="/share" className="bg-secondary-container text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-secondary-container/20 hover:scale-[1.02] active:scale-95 transition-all duration-300">
  أنا في الباص (شارك موقعك)
</Link>
              <Link href="/routes" className="border-2 border-primary text-primary px-8 py-4 rounded-2xl text-lg font-bold hover:bg-primary/5 transition-all">
                استكشف الخطوط
              </Link>
            </div>
          </div>

          {/* الصورة والبطاقة العائمة (اليسار) */}
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -z-10 w-full h-full bg-primary/10 blur-3xl rounded-full scale-110"></div>
            <div className="bg-white p-4 rounded-[2rem] shadow-2xl border border-gray-100 relative overflow-hidden">
              {/* الصورة باستخدام رابط مؤقت من تصميمك */}
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB85seZch77ekGRf61Cv4jSl5CF2_zdYuLAm3yvb3-vpcWWZtbaA52hLQk759MGkxja9o0W6gvCSJlk9AJha5PRP-Q6_zW5faWeME4VZFmSlvbyJYnS-8HE-Bhu5_-1C6yA7aGEPIqv2Jy9PUwT3smcN0_wThJX4FY9Tzq_gy-SnN9gPHCZ6lmunmkB76oCyM1FFcyZP1iIiEazaLkRCoBR_GOH2EYOJTGNZnUnZTaZqCyHZnTqohVF-iBnlj-GmD76RQgiROLK_gU" 
                alt="تتبع باصات الجامعة" 
                className="w-full h-auto rounded-2xl"
              />
              
              {/* بطاقة عائمة متحركة */}
              <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-primary/20 flex items-center gap-4 animate-bounce-subtle">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">near_me</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">الباص القادم</p>
                  <p className="font-bold text-primary">يصل خلال ٤ دقائق</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. قسم كيف يعمل (How it works) */}
      <section className="py-24 px-6 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">كيف يعمل متتبع الباصات؟</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">ثلاث خطوات بسيطة لضمان وصولك إلى محاضراتك في الوقت المحدد دائماً.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* خطوة 1 */}
            <div className="p-8 rounded-[2rem] bg-surface-container-low border border-gray-100 hover:border-primary/30 transition-all group text-right">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">share_location</span>
              </div>
              <h3 className="text-xl font-bold mb-3">شارك موقعك</h3>
              <p className="text-gray-600">الطلاب المتواجدون داخل الباص يقومون بمشاركة موقعهم بشكل آمن لتعميم الفائدة.</p>
            </div>

            {/* خطوة 2 */}
            <div className="p-8 rounded-[2rem] bg-surface-container-low border border-gray-100 hover:border-primary/30 transition-all group text-right">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">map</span>
              </div>
              <h3 className="text-xl font-bold mb-3">تتبع الباصات</h3>
              <p className="text-gray-600">شاهد حركة الباصات مباشرة على الخريطة وحدد موقعك الحالي بالنسبة لأقرب باص.</p>
            </div>

            {/* خطوة 3 */}
            <div className="p-8 rounded-[2rem] bg-surface-container-low border border-gray-100 hover:border-primary/30 transition-all group text-right">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">alarm_on</span>
              </div>
              <h3 className="text-xl font-bold mb-3">ودّع الانتظار</h3>
              <p className="text-gray-600">اعرف الوقت الفعلي المتبقي لوصول الباص وانزل من منزلك أو السكن في اللحظة المناسبة.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}