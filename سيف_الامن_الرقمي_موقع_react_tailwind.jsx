import React from "react";

// سيف الأمن الرقمي - صفحة رئيسية React جاهزة للعرض في Visual Studio Code
// ملاحظة: يفترض أن المشروع مُعدّ بـ React + Tailwind CSS.

export default function CyberShieldSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-blue-100 to-white text-slate-900">
      {/* Navbar */}
      <header className="backdrop-blur-sm sticky top-0 z-40">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L3 6v6c0 5 3.8 9.7 9 10 5.2-.3 9-5 9-10V6l-9-4z" fill="white" />
                <path d="M12 8a4 4 0 100 8 4 4 0 000-8z" fill="#93C5FD" opacity="0.95"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold">سيف الأمن الرقمي</h1>
              <p className="text-sm text-slate-600">تعليم الأمن السيبراني والمساعدة العملية</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a className="text-slate-700 hover:text-blue-700" href="#courses">الدورات</a>
            <a className="text-slate-700 hover:text-blue-700" href="#resources">الموارد</a>
            <a className="text-slate-700 hover:text-blue-700" href="#help">المساعدة</a>
            <a className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:scale-105 transform transition">انضم الآن</a>
          </div>

          <div className="md:hidden">
            <button aria-label="فتح القائمة" className="p-2 rounded-lg bg-white/60 shadow">☰</button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">حافظ على بياناتك — تعلّم الأمن السيبراني بطريقة عملية وفخمة</h2>
            <p className="mt-4 text-lg text-slate-700">دورات، مشاريع تطبيقية، أدوات، وفريق دعم مخصص لمساعدتك خطوة بخطوة. مناسب للمبتدئين والمحترفين.</p>

            <div className="mt-6 flex gap-4">
              <a href="#courses" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg font-medium">ابدأ الدورة</a>
              <a href="#help" className="px-6 py-3 border border-blue-200 rounded-lg text-blue-700 font-medium">اطلب مساعدة</a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-2xl shadow">
                <p className="text-2xl font-semibold">120+</p>
                <p className="text-sm text-slate-500">مادة تعليمية</p>
              </div>
              <div className="p-4 bg-white rounded-2xl shadow">
                <p className="text-2xl font-semibold">8k+</p>
                <p className="text-sm text-slate-500">طالب مسجل</p>
              </div>
              <div className="p-4 bg-white rounded-2xl shadow">
                <p className="text-2xl font-semibold">95%</p>
                <p className="text-sm text-slate-500">رضا المتعلمين</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-blue-200">
              <div className="bg-gradient-to-br from-blue-700 to-indigo-700 p-8 text-white">
                <h3 className="text-2xl font-bold">مسار الأمن الأساسي</h3>
                <p className="mt-2 text-sm text-blue-100/90">تعلم المفاهيم الأساسية: الشبكات، التشفير، واختبار الاختراق الأخلاقي.</p>

                <ul className="mt-4 space-y-2 text-blue-100/90">
                  <li>• مقدمة إلى الشبكات</li>
                  <li>• أساسيات التشفير</li>
                  <li>• أدوات اختبار الاختراق</li>
                </ul>

                <div className="mt-6 flex gap-3">
                  <a className="px-4 py-2 bg-blue-200/20 rounded-md border border-white/10">تعرف أكثر</a>
                  <a className="px-4 py-2 bg-white text-blue-700 rounded-md font-medium">سجل الآن</a>
                </div>
              </div>

              <div className="p-6 bg-white">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-slate-500">المعلم</p>
                    <p className="font-medium">د. سامي العلي</p>
                  </div>
                  <div className="space-y-2 text-right">
                    <p className="text-sm text-slate-500">المدة</p>
                    <p className="font-medium">12 أسبوع</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-3xl bg-gradient-to-tr from-blue-100 to-white opacity-80 blur-3xl" />
          </div>
        </section>

        {/* Features */}
        <section className="mt-16">
          <h3 className="text-2xl font-semibold">ماذا نقدّم؟</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {title: 'دورات تطبيقية', desc: 'مختبرات عملية وسياسات أمنة لتعلم حقيقي.'},
              {title: 'استشارات وحلول', desc: 'مساعدة لمؤسسات صغيرة ومتوسطة لتأمين بنيتها.'},
              {title: 'محتوى عربي مبسّط', desc: 'مؤلفات ومقالات وفيديوهات باللغة العربية.'}
            ].map((f, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl shadow hover:scale-102 transform transition">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 font-bold">{i+1}</div>
                <h4 className="mt-4 font-semibold">{f.title}</h4>
                <p className="mt-2 text-slate-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Courses */}
        <section id="courses" className="mt-16">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">الدورات المميزة</h3>
            <a className="text-sm text-blue-600">عرض كل الدورات →</a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {title: 'أساسيات الشبكات', hours: '24 ساعة', level: 'مبتدئ'},
              {title: 'تشفير وخصوصية', hours: '30 ساعة', level: 'متوسط'},
              {title: 'اختبار اختراق عملي', hours: '40 ساعة', level: 'متقدم'},
            ].map((c, i) => (
              <article key={i} className="p-6 bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow hover:scale-102 transform transition">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{c.title}</h4>
                  <span className="text-sm text-slate-500">{c.level}</span>
                </div>
                <p className="mt-3 text-slate-600">مدة الدورة: {c.hours}</p>
                <div className="mt-4 flex gap-3">
                  <a className="px-4 py-2 bg-blue-600 text-white rounded-md">سجل</a>
                  <a className="px-4 py-2 border rounded-md">تفاصيل</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Resources */}
        <section id="resources" className="mt-16">
          <h3 className="text-2xl font-semibold">الموارد والأدوات</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            {['مقالات', 'مختبرات', 'أدوات مفتوحة', 'قوائم مرجعية'].map((r, i) => (
              <div key={i} className="p-4 bg-white rounded-lg shadow text-center">
                <p className="font-medium">{r}</p>
                <p className="text-sm text-slate-500 mt-2">محتوى عربي عالي الجودة</p>
              </div>
            ))}
          </div>
        </section>

        {/* Help / Contact */}
        <section id="help" className="mt-16 bg-gradient-to-r from-blue-50 to-white p-8 rounded-2xl shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-semibold">هل تحتاج مساعدة مخصصة؟</h3>
              <p className="mt-3 text-slate-600">فريقنا جاهز للرد على استفساراتك وتقديم استشارات تأمين مخصصة.</p>

              <ul className="mt-4 text-slate-600 space-y-2">
                <li>• استجابة سريعة</li>
                <li>• تقييم نقاط الضعف</li>
                <li>• خطة تحسينية واضحة</li>
              </ul>
            </div>

            <form className="bg-white p-6 rounded-lg shadow">
              <label className="block text-sm text-slate-600">الاسم</label>
              <input className="mt-1 w-full p-3 border rounded-lg" placeholder="اسمك" />

              <label className="block text-sm text-slate-600 mt-4">البريد الإلكتروني</label>
              <input className="mt-1 w-full p-3 border rounded-lg" placeholder="name@example.com" />

              <label className="block text-sm text-slate-600 mt-4">رسالتك</label>
              <textarea className="mt-1 w-full p-3 border rounded-lg" rows={4} placeholder="كيف نساعدك؟" />

              <div className="mt-4 flex justify-end">
                <button type="button" className="px-5 py-2 bg-blue-600 text-white rounded-lg">أرسل</button>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 py-10 text-sm text-slate-600">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold">سيف الأمن الرقمي</h4>
              <p className="mt-2">مهمتنا نشر ثقافة الأمن السيبراني وتمكين المستخدمين والمؤسسات.</p>
            </div>

            <div>
              <h4 className="font-semibold">روابط سريعة</h4>
              <ul className="mt-2 space-y-1">
                <li>الدورات</li>
                <li>الموارد</li>
                <li>الأسئلة المتكررة</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold">تابعنا</h4>
              <p className="mt-2">البريد: contact@cybershield.example</p>
            </div>
          </div>

          <div className="mt-8 text-center text-slate-400">© {new Date().getFullYear()} سيف الأمن الرقمي — جميع الحقوق محفوظة</div>
        </footer>
      </main>
    </div>
  );
}
