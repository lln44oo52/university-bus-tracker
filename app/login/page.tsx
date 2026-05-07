// المسار: app/login/page.tsx
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-32 px-6">
      <div className="max-w-md w-full bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] shadow-sm text-right">
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-black text-primary mb-2">تسجيل الدخول</h1>
          <p className="text-sm text-gray-500">مرحباً بعودتك! ادخل بياناتك للمتابعة.</p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 mr-1">البريد الإلكتروني الجامعي</label>
            <div className="relative">
              <input className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-right" placeholder="example@university.edu.sa" type="email" />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 mr-1">كلمة المرور</label>
            <div className="relative">
              <input className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-right" placeholder="••••••••" type="password" />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
            </div>
          </div>
          <button className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg hover:opacity-90 transition-all flex justify-center items-center gap-2">
            تسجيل الدخول <span className="material-symbols-outlined text-lg">login</span>
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          ليس لديك حساب؟ <Link href="/register" className="text-secondary font-bold hover:underline">أنشئ حساباً جديداً</Link>
        </p>
      </div>
    </div>
  );
}