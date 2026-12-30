// file path: app/ar/tools/code-unminifier/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import CodeUnminifierWorkspace from "@/components/CodeUnminifierWorkspace";

const SITE_URL = "https://textarabi.com";

export const metadata: Metadata = {
  title:
    "أداة فك ضغط وتنسيق الكود ومصدر الصفحات (HTML, JS, CSS, JSON) | تكست عربي",
  description:
    "فك ضغط وتنسيق كود مصدر الصفحات (View-Source) وملفات HTML و JavaScript و CSS و JSON المضغوطة فوراً داخل متصفحك مع حماية كاملة للنصوص العربية والترميز الموحد UTF-8.",
  alternates: {
    canonical: `${SITE_URL}/ar/tools/code-unminifier/`,
    languages: {
      en: `${SITE_URL}/tools/code-unminifier/`,
      ar: `${SITE_URL}/ar/tools/code-unminifier/`,
    },
  },
};

export default function CodeUnminifierArPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كيف يمكنني فك ضغط كود مصدر الصفحة (View-Source) المضغوط في سطر واحد؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "افتح مصدر الصفحة في متصفح Chrome عبر كتابة view-source: قبل رابط الموقع، ثم انسخ الكود بالكامل (Ctrl+A ثم Ctrl+C) واضغط على زر لصق وتنسيق سريع في الأداة لإعادة ترتيب الوسوم بوضوح.",
        },
      },
      {
        "@type": "Question",
        name: "هل يتم رفع الأكواد البرمجية إلى خوادم خارجية؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "لا. تتم جميع عمليات فك الضغط والتنسيق محلياً بنسبة 100% داخل ذاكرة متصفحك دون إرسال أو تخزين أي بيانات على الإنترنت.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-10 pb-16" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto px-4 mb-8 text-center sm:text-right">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-cairo mb-3">
          أداة فك ضغط وتنسيق الكود ومصدر الصفحات (Code Unminifier)
        </h1>
        <p className="text-slate-600 font-tajawal text-base max-w-3xl">
          حوّل كود مصدر الصفحات المضغوط في سطر واحد (View-Source) وملفات HTML و
          JavaScript و CSS و JSON إلى كود منسق وسهل القراءة فوراً داخل متصفحك.
        </p>
      </div>

      {/* Primary Workspace */}
      <CodeUnminifierWorkspace lang="ar" />

      {/* Agency Conversion Callout */}
      <div className="max-w-5xl mx-auto px-4 mt-4">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 font-tajawal shadow-2xs">
          <span>
            <strong className="text-slate-900 font-cairo">
              هل تواجه بطئاً في موقعك أو مشاكل في دعم اللغة العربية RTL؟
            </strong>{" "}
            نقدم خدمات تطوير مواقع Next.js و WordPress وتحسين سرعة الأداء.
          </span>
          <a
            href="https://freelancewebdesignusa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-blue-600 font-bold hover:text-blue-800 underline"
          >
            اطلب استشارة مجانية لموقعك &larr;
          </a>
        </div>
      </div>

      {/* Technical Guide & FAQ */}
      <section className="max-w-5xl mx-auto px-4 mt-12 py-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold mb-4 font-cairo text-slate-900">
          فك ضغط أكواد HTML و JavaScript مع الحفاظ على سلامة النصوص العربية
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 font-tajawal space-y-6 text-base leading-relaxed">
          <p>
            تعتمد مواقع الويب الحديثة المبنية على Next.js و React و WordPress
            على ضغط ملفات HTML و CSS و JavaScript في سطر أفقي واحد لتقليل حجم
            البيانات وتسريع التحميل. تتيح لك هذه الأداة إعادة تنسيق الكود وتنظيم
            المسافات البادئة لفحص بنية الصفحة أو تصحيح الأخطاء البرمجية بسرعة.
          </p>

          <p>
            كما يمكنك تنظيف النصوص العربية وإزالة التشكيل الزائد أو تنسيق بيانات
            JSON عبر{" "}
            <Link
              href="/ar/tools/arabic-text-normalizer/"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              أداة معالجة وتطبيع النصوص العربية الشاملة
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
