// المسار: app/how-it-works/page.tsx

export default function HowItWorksPage() {
  const steps = [
    { 
      id: 1, 
      title: "سجّل الدخول", 
      desc: "أنشئ حسابك الجامعي لتكون جزءاً من المجتمع التشاركي.",
      icon: "person_add",
      color: "text-primary"
    },
    { 
      id: 2, 
      title: "شارك موقعك", 
      desc: "فقط عندما تكون داخل الباص، اضغط زر المشاركة لمساعدة زملائك.",
      icon: "share_location",
      color: "text-secondary-container"
    },
    { 
      id: 3, 
      title: "تتبع مباشرة", 
      desc: "شاهد حركة الباصات لحظة بلحظة وحدد الوقت المتبقي لوصولها.",
      icon: "map",
      color: "text-primary"
    },
    { 
      id: 4, 
      title: "فعّل الإشعارات", 
      desc: "لا تفوت باصك أبداً مع التنبيهات الذكية عند اقترابه من محطتك.",
      icon: "notifications_active",
      color: "text-secondary-container"
    }
  ];

  const faqs = [
    { q: "هل يستهلك التطبيق الكثير من البطارية؟", a: "لقد تم تصميم النظام ليكون خفيفاً جداً، حيث يتم تحديث الموقع فقط عند الضرورة القصوى وبالتنسيق مع أنظمة توفير الطاقة." },
    { q: "كيف يتم ضمان دقة المعلومات؟", a: "يعتمد النظام على خوارزمية ذكية تقارن بيانات عدة طلاب في نفس الموقع لضمان عرض بيانات حقيقية للباص." },
    { q: "هل خصوصيتي محمية عند مشاركة الموقع؟", a: "نعم تماماً، نحن نتتبع موقع الباص مجهول الهوية ولا نربط البيانات بهويتك الشخصية إطلاقاً." }
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-right">
      
      {/* 1. رأس الصفحة */}
      <section className="text-center mb-20">
        <h1 className="text-4xl font-black text-on-surface mb-4">كيف يعمل متتبع باصات الجامعة؟</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          تعرف على مشروعنا التشاركي وكيف يسهل حياتك الجامعية من خلال تحويل بيانات الطلاب إلى معلومات حقيقية تخدم الجميع.
        </p>
      </section>

      {/* 2. قسم المشكلة والحل (Bento Grid) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
        <div className="p-10 rounded-[2.5rem] bg-surface-container-low border border-gray-100 flex flex-col gap-6">
          <div className="w-14 h-14 bg-error-container text-error rounded-2xl flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">warning</span>
          </div>
          <h3 className="text-2xl font-bold">المشكلة التي نحلها</h3>
          <p className="text-gray-600 leading-relaxed">
            الانتظار العشوائي في مواقف الباصات يسبب ضياع الوقت والتوتر. الطلاب لا يعرفون متى سيصل الباص التالي، مما يؤدي إلى ازدحام غير منظم وإحباط مستمر وتأخر عن المحاضرات.
          </p>
        </div>

        <div className="p-10 rounded-[2.5rem] bg-primary/5 border-2 border-primary/20 flex flex-col gap-6">
          <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
          </div>
          <h3 className="text-2xl font-bold text-primary">الحل الذكي الذي نقدمه</h3>
          <p className="text-gray-600 leading-relaxed">
            نظام تتبع تشاركي (Crowdsourcing). عندما تكون في الباص، يشارك التطبيق موقع الباص مجهول الهوية مع زملائك المنتظرين، مما يوفر خريطة حية ودقيقة للجميع بدون تكاليف باهظة.
          </p>
        </div>
      </section>

      {/* 3. خطوات الاستخدام */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-center mb-12">أربع خطوات بسيطة لتجربة أفضل</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step) => (
            <div key={step.id} className="relative p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:border-primary transition-all text-center">
              <div className={`w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 mx-auto ${step.color}`}>
                <span className="material-symbols-outlined text-4xl">{step.icon}</span>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-bold text-sm text-gray-400">
                {step.id}
              </div>
              <h4 className="text-lg font-bold mb-2">{step.title}</h4>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. الأسئلة الشائعة */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">الأسئلة الشائعة</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all">
              <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-gray-50">
                <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-gray-400">expand_more</span>
                <span className="font-bold text-right">{faq.q}</span>
              </summary>
              <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed text-right">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}