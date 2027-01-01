// file path: app/ar/about/page.tsx
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "من نحن | المهندس جوزيف توماس",
  description:
    "تعرف على المهندس جوزيف توماس، خبير هندسة البرمجيات والسيو. محاضر سابق في جامعة حلب ومطور منصات لغوية متقدمة.",
  alternates: getPageAlternates("/about/", "ar"),
};

export default function AboutAR() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: "المهندس جوزيف توماس",
      url: "https://textarabi.com/ar/about",
      inLanguage: "ar",
      mainEntity: {
        "@type": "Person",
        name: "Eng. Joseph Thomas",
        alternateName: "جوزيف توماس",
        jobTitle: "Computer Science Engineer & Web Developer",
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Aleppo University",
          },
          {
            "@type": "EducationalOrganization",
            name: "Concordia University",
          },
        ],
        sameAs: ["https://freelancewebdesignusa.com/"],
        knowsAbout: [
          "Web Development",
          "Search Engine Optimization (SEO)",
          "Arabic Text Processing",
          "RTL Typography",
        ],
      },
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
          name: "من نحن",
          item: "https://textarabi.com/ar/about",
        },
      ],
    },
  ];

  return (
    <article className="max-w-4xl mx-auto px-4 py-12 font-tajawal" dir="rtl">
      {/* Schema.org Structured Data */}
      {jsonLd.map((schema, index) => (
        <script
          key={`ar-about-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm">
        <h1 className="text-3xl md:text-4xl font-black mb-6 text-slate-900 tracking-tight">
          المهندس جوزيف توماس
        </h1>

        <p className="text-lg text-slate-700 mb-4 leading-relaxed">
          أنا المهندس جوزيف توماس، مهندس حاسب تخرجت من جامعة حلب، حيث تشرفت
          أيضاً بالعمل كمحاضر لمادة تكنولوجيا المعلومات في الجامعة نفسها. أعمل
          في مجال تطوير الويب، هندسة البرمجيات، وتحسين محركات البحث (SEO) منذ
          عام ١٩٩٩، مما يمنحني خبرة تمتد لأكثر من ربع قرن في بناء وتطوير المنصات
          الرقمية.
        </p>

        <p className="text-lg text-slate-700 mb-6 leading-relaxed">
          تجلت خبرتي الأكاديمية والمهنية عبر الدمج بين الأسس البرمجية الصلبة
          والتطبيق العملي المتقدم. بفضل دراستي الإضافية في جامعة كونكورديا
          (Concordia University) في مونتريال، أمتلك منظوراً دولياً شاملاً في
          هندسة وتصميم الأنظمة متعددة اللغات وتجربة المستخدم.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-slate-900 mt-8">
          الخلفية المهنية والأكاديمية
        </h2>

        <p className="text-slate-700 mb-4 leading-relaxed">
          تم تصميم منصة TextArabi لمعالجة التحديات المعقدة في تكنولوجيا النصوص
          العربية، وهندسة الويب، ومعالجة المحارف. ترتكز خبرتي ومجالات تخصصي على
          النقاط التالية:
        </p>

        <ul className="list-disc pr-6 space-y-3 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>الخبرة الأكاديمية:</strong> محاضر سابق لعلوم الحاسب في جامعة
            حلب وخريج كليتها بدرجة بكالوريوس في هندسة علوم الحاسب.
          </li>
          <li>
            <strong>هندسة البرمجيات وتطوير الويب:</strong> خبرة عميقة في تطوير
            التطبيقات المتكاملة، Next.js، التقنيات الحديثة، وإدارة قواعد
            البيانات.
          </li>
          <li>
            <strong>التخصص اللغوي العربي:</strong> خبير في قواعد اللغة العربية،
            التشكيل (Tashkeel)، معالجة الرموز البرمجية، وتحسين عرض الخطوط
            وتنسيقات النصوص من اليمين إلى اليسار (RTL Typography).
          </li>
          <li>
            <strong>تحسين الأداء والسيو (SEO):</strong> تحسين مؤشرات الأداء
            الأساسية للويب (Core Web Vitals)، تنفيذ ترميز البيانات المهيكلة
            (Schema Markup)، وإجراء عمليات التدقيق التقني الشاملة.
          </li>
        </ul>

        <h2 className="text-2xl font-bold mb-4 text-slate-900 mt-8">
          معايير الجودة والتحقق والموثوقية
        </h2>

        <p className="text-slate-700 mb-4 leading-relaxed">
          تخضع كافة الأدوات، المحولات، والمقالات التقنية المنشورة على موقع
          TextArabi لاختبارات صارمة تضمن الدقة المتناهية وملاءمتها لاحتياجات
          المطورين وصنّاع المحتوى العرب. نحن نلتزم بأعلى معايير الشفافية والأمان
          التقني لتقديم محتوى موثوق وعالي القيمة.
        </p>

        <p className="text-slate-700 mb-6 leading-relaxed">
          نحن نرحب دائماً بملاحظات ومقترحات المطورين والمستخدمين لتحسين وتطوير
          أدواتنا البرمجية لتلبية أحدث معايير الويب العالمية.
        </p>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 my-8">
          <h3 className="font-bold text-blue-900 mb-2 text-lg">
            رؤيتي المهنية
          </h3>
          <p className="text-slate-700 leading-relaxed">
            أكرس خبرتي الممتدة لأكثر من ربع قرن في تقديم أدوات دقيقة وعالية
            الأداء لمعالجة النصوص. هدفي الرئيسي هو هندسة حلول رقمية متطورة تخدم
            المستخدم والمطور العربي، وتسهل تفاعله مع تقنيات الويب الحديثة بكفاءة
            وثبات.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200">
          <p className="text-slate-700 mb-2">
            للمزيد من المعلومات حول خدمات الاستشارات البرمجية وتصميم الويب
            المتقدمة:
          </p>
          <Link
            href="https://freelancewebdesignusa.com/"
            className="text-blue-600 font-bold hover:underline inline-flex items-center gap-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Freelance Web Design USA LLC
            <span aria-hidden="true">&larr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
