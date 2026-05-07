// المسار: app/register/page.tsx
"use client"; // ضروري لأننا سنستخدم أزرار وتفاعلات

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // إرسال البيانات لـ Supabase
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }, // تخزين الاسم الكامل أيضاً
      },
    });

    if (error) {
      setMessage(`خطأ: ${error.message}`);
    } else {
      setMessage("تم إنشاء الحساب! يرجى مراجعة بريدك الإلكتروني لتأكيد الحساب.");
      // بعد فترة قصيرة، حوله لصفحة الدخول
      setTimeout(() => router.push("/login"), 3000);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-32 px-6">
      <div className="max-w-xl w-full bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] shadow-sm text-right relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-secondary-container/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-black text-secondary-container mb-2">إنشاء حساب جديد</h2>
            <p className="text-sm text-gray-500">انضم إلينا لتتمكن من تتبع حافلتك في الوقت الفعلي.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {message && <p className={`p-3 rounded-lg text-center text-xs ${message.includes('خطأ') ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>{message}</p>}
            
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 mr-1">الاسم الكامل</label>
              <input 
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-sm focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/20 outline-none transition-all text-right" 
                placeholder="أدخل اسمك الثلاثي" 
                type="text" 
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 mr-1">البريد الإلكتروني الجامعي</label>
              <input 
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-sm focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/20 outline-none transition-all text-right" 
                placeholder="example@university.edu.sa" 
                type="email" 
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 mr-1">كلمة المرور</label>
              <input 
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-sm focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/20 outline-none transition-all text-right" 
                placeholder="••••••••" 
                type="password" 
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            <button 
              disabled={loading}
              className="w-full bg-secondary-container text-white font-bold py-4 rounded-2xl shadow-lg hover:opacity-90 transition-all flex justify-center items-center gap-2"
            >
              {loading ? "جاري المعالجة..." : "إنشاء حساب"} 
              {!loading && <span className="material-symbols-outlined text-lg">person_add</span>}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            لديك حساب بالفعل؟ <Link href="/login" className="text-primary font-bold hover:underline">تسجيل الدخول</Link>
          </p>
        </div>
      </div>
    </div>
  );
}