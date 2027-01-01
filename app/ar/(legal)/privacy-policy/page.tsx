// file path: app/ar/(legal-ar)/privacy-policy/page.tsx
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ShieldCheck,
  Cookie,
  Eye,
  Scale,
  Megaphone,
  UserCheck,
  Mail,
} from "lucide-react";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | تيكست عربي",
  description:
    "اقرأ سياسة الخصوصية لـ تيكست عربي. تعرف على كيفية التعامل مع المعلومات، والتزامنا بالخصوصية من جانب العميل، وقواعد الامتثال لـ Google AdSense.",
  alternates: getPageAlternates("/privacy-policy/", "ar"),
};

export default function PrivacyPolicyAR() {
  const lastUpdated = "15 نوفمبر 2026";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "PrivacyPolicy",
      name: "سياسة الخصوصية | تيكست عربي",
      description:
        "وثيقة سياسة الخصوصية التي توضح جمع البيانات المعالجة محلياً وإرشادات الإعلانات عبر شبكة Google AdSense.",
      url: "https://textarabi.com/ar/privacy-policy",
      inLanguage: "ar",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "الرئيسية",
          item: "https://textarabi.com/ar",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "سياسة الخصوصية",
          item: "https://textarabi.com/ar/privacy-policy",
        },
      ],
    },
  ];

  return (
    <div
      className="max-w-4xl mx-auto px-4 py-12 md:py-16 font-tajawal text-slate-800"
      dir="rtl"
    >
      {/* Structured Data (JSON-LD) */}
      {jsonLd.map((schema, index) => (
        <script
          key={`privacy-ar-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Back to Application Link (Fixed for RTL) */}
      <div className="mb-8">
        <Link
          href="/ar"
          className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors group"
        >
          <ArrowRight className="w-4 h-4 transition-transform group-hover:-translate-x-[4px]" />
          <span>العودة إلى التطبيق الرئيسي</span>
        </Link>
      </div>

      {/* Main Structural Card Container */}
      <article className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-2xs space-y-8">
        {/* Document Header */}
        <div className="border-b border-slate-100 pb-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            سياسة الخصوصية
          </h1>
          <p className="text-xs font-medium text-slate-400">
            آخر تحديث: {lastUpdated}
          </p>
        </div>

        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
          في تيكست عربي، والتي يمكن الوصول إليها من{" "}
          <Link
            href="https://textarabi.com/ar"
            className="text-blue-600 hover:underline font-sans"
            dir="ltr"
          >
            textarabi.com/ar
          </Link>{" "}
          وتُدار بواسطة شركة{" "}
          <span className="font-sans" dir="ltr">
            Freelance Web Design USA LLC
          </span>
          ، تعد خصوصية زوارنا إحدى أولوياتنا الرئيسية. تحدد وثيقة سياسة الخصوصية
          هذه أنواع المعلومات التي يتم جمعها وتسجيلها بواسطة تيكست عربي وكيفية
          استخدامها بما يتوافق مع شبكات تحقيق الدخل وشركاء الإعلانات مثل{" "}
          <span className="font-sans" dir="ltr">
            Google AdSense
          </span>{" "}
          و{" "}
          <span className="font-sans" dir="ltr">
            Mediavine (Journey)
          </span>
          .
        </p>

        {/* Quick Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex items-start gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">
                المعالجة المحلية الكاملة
              </h3>
              <p className="text-xs text-slate-500 leading-normal">
                تبقى بياناتك بالكامل داخل محرك المتصفح الخاص بجهازك. نحن لا نقوم
                بحفظ أو تخزين النصوص المدخلة نهائياً.
              </p>
            </div>
          </div>
          <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex items-start gap-3">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">
                ملفات تعريف الارتباط الإعلانية والتحليلية
              </h3>
              <p className="text-xs text-slate-500 leading-normal">
                تُستخدم ملفات تعريف الارتباط القياسية لخدمة الإعلانات السياقية
                وقياس أداء الموقع وفقاً لتفضيلات الموافقة الخاصة بك.
              </p>
            </div>
          </div>
        </div>

        {/* Section 1 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>1. بيئة عمل جانب العميل وبيانات التحليل نصياً</h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            يعمل تيكست عربي كأداة معالجة وتنسيق من جانب العميل فقط
            (Client-Side). يتم تشغيل النصوص البرمجية، ومطابقات الـ Regex،
            ومعالجة التشكيل، ومدخلات البيانات المضمنة داخل لوحات التحكم النشطة
            بالكامل داخل بيئة حماية متصفحك المعزولة.
          </p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            نحن لا نقوم بنقل أو تسجيل أو الاحتفاظ ببياناتك ومعالجاتك النصية عبر
            أي قواعد بيانات خارجية أو بنى تحتية سحابية.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Cookie className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>2. ملفات السجل وملفات تعريف الارتباط التحليلية</h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            يتبع تيكست عربي الإجراءات القياسية لاستخدام ملفات السجل (Log Files)
            والتحليلات المجمّعة. تشمل المعلومات التي تجمعها ملفات السجل عناوين
            بروتوكول الإنترنت (IP)، ونوع المتصفح، ومزود خدمة الإنترنت (ISP)،
            وطابع التاريخ والوقت، وصفحات الإحالة والخروج، ومقاييس التفاعل.
          </p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            هذه البيانات غير مرتبطة بأي معلومات تحدد الهوية الشخصية، ويقتصر
            الغرض منها على تحليل الاتجاهات، والحفاظ على سرعة وأداء الموقع،
            وإدارة المنصة، وفهم التركيبة الديموغرافية للزوار بشكل إجمالي.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Eye className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>3. ملف تعريف الارتباط Google DoubleClick DART و AdSense</h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            تعد شركة Google أحد مورّدي الإعلانات من الأطراف الثالثة على موقعنا،
            وتستخدم ملفات تعريف الارتباط المعروفة باسم DART لعرض الإعلانات لزوار
            موقعنا بناءً على زيارتهم لموقع textarabi.com والمواقع الأخرى على
            الإنترنت.
          </p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            يجوز للزوار رفض استخدام ملفات تعريف الارتباط DART عبر زيارة سياسة
            الخصوصية الخاصة بشبكة إعلانات Google والمحتوى على الرابط التالي:{" "}
            <Link
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline break-all font-sans"
              dir="ltr"
            >
              https://policies.google.com/technologies/ads
            </Link>
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Megaphone className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>4. الإعلانات المبرمجة عبر Mediavine و Journey و Grow</h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            يتعاون موقع تيكست عربي مع شبكة Mediavine (بما في ذلك Journey by
            Mediavine وأدوات التفاعل Grow) لإدارة الإعلانات القائمة على
            الاهتمامات وأدوات تفاعل الجمهور. قد تستخدم Mediavine وشركاؤها
            الإعلانيون ملفات تعريف الارتباط وإشارات الويب ومعرّفات التخزين
            المحلي لجمع بيانات غير محددة للهوية الشخصية—مثل عنوان IP ونوع الجهاز
            ونظام التشغيل ونشاط التصفح—لتقديم إعلانات ملائمة.
          </p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            حيثما يقتضي القانون ذلك (بما في ذلك المنطقة الاقتصادية الأوروبية
            والمملكة المتحدة والولايات الأمريكية المعمول بها)، تتم إدارة
            الموافقة عبر منصة إدارة الموافقة (CMP) الخاصة بنا. يمكنك الاطلاع على
            مزيد من التفاصيل حول ممارسات جمع البيانات لدى Mediavine وخيارات
            إلغاء الاشتراك عبر:{" "}
            <Link
              href="https://www.mediavine.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline break-all font-sans"
              dir="ltr"
            >
              https://www.mediavine.com/privacy-policy/
            </Link>
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Scale className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>
              5. سياسات خصوصية الأطراف الثالثة والتحكم بملفات تعريف الارتباط
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            لا تنطبق سياسة خصوصية تيكست عربي على المعلنين الخارجيين أو المواقع
            الإلكترونية الأخرى، لذا ننصحك بمراجعة سياسات الخصوصية الخاصة بخوادم
            إعلانات الأطراف الثالثة للاطلاع على ممارساتهم وإرشادات إلغاء
            الاشتراك.
          </p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            يمكنك أيضاً تعطيل ملفات تعريف الارتباط أو مسحها في أي وقت من خلال
            إعدادات متصفح الويب الخاص بك.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <UserCheck className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>6. حقوق حماية البيانات بموجب CCPA و GDPR</h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            نحرص على أن تكون على دراية تامة بجميع حقوق حماية البيانات الخاصة بك
            بموجب لائحة GDPR وقوانين CCPA/CPRA. يحق لكل مستخدم طلب الوصول إلى
            بياناته الشخصية أو تصحيحها أو محوها، بالإضافة إلى الحق في تقييد
            المعالجة أو الاعتراض عليها والحق في نقل البيانات.
          </p>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            نلتزم بالرد على جميع طلبات الخصوصية الموثقة خلال مدة أقصاها 30
            يوماً.
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-3 border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
            <Mail className="w-5 h-5 text-blue-600 shrink-0" />
            <h2>7. معلومات التواصل</h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed pr-7">
            إذا كانت لديك أي استفسارات حول سياسة الخصوصية هذه أو كنت ترغب في
            ممارسة حقوق حماية البيانات الخاصة بك، يرجى التواصل معنا عبر{" "}
            <Link href="/ar/about" className="text-blue-600 hover:underline">
              صفحة من نحن ومعلومات الناشر
            </Link>{" "}
            أو من خلال البوابة الرسمية للشركة المشغّلة على{" "}
            <Link
              href="https://freelancewebdesignusa.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-sans"
              dir="ltr"
            >
              freelancewebdesignusa.com
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
