import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="flex flex-col items-center gap-6 max-w-7xl mx-auto px-6 text-center">
        
        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-12 text-right mb-8">
          {/* قسم الشعار والوصف */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 justify-end">
              <span className="text-lg font-bold text-gray-800">متتبع باصات الجامعة</span>
              <span className="material-symbols-outlined text-primary">directions_bus</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              مشروع طلابي يهدف لتسهيل حياة الطلاب اليومية من خلال توظيف التكنولوجيا لمجتمع جامعي أفضل.
            </p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="font-bold mb-4 text-primary">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><Link href="/" className="hover:text-secondary-container transition-colors">الرئيسية</Link></li>
              <li><Link href="/routes" className="hover:text-secondary-container transition-colors">خريطة الخطوط</Link></li>
              <li><Link href="/how-it-works" className="hover:text-secondary-container transition-colors">عن المشروع</Link></li>
            </ul>
          </div>

          {/* الدعم */}
          <div>
            <h4 className="font-bold mb-4 text-primary">الدعم</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><Link href="#" className="hover:text-secondary-container transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link href="#" className="hover:text-secondary-container transition-colors">اتصل بنا</Link></li>
              <li><Link href="#" className="hover:text-secondary-container transition-colors">تقديم بلاغ</Link></li>
            </ul>
          </div>

          {/* قانوني */}
          <div>
            <h4 className="font-bold mb-4 text-primary">قانوني</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><Link href="#" className="hover:text-secondary-container transition-colors">سياسة الخصوصية</Link></li>
              <li><Link href="#" className="hover:text-secondary-container transition-colors">الشروط والأحكام</Link></li>
            </ul>
          </div>
        </div>

        {/* الجزء السفلي */}
        <div className="w-full pt-8 border-t border-gray-200 flex flex-col md:flex-row-reverse justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:text-secondary-container transition-all">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:text-secondary-container transition-all">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
          </div>
          <p className="text-xs text-gray-500">
            جميع الحقوق محفوظة لمتتبع باصات الجامعة © ٢٠٢٤
          </p>
        </div>
        
      </div>
    </footer>
  );
}