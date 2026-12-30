// file path: app/ar/tools/text-to-speech/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import SpeechPlayer from "@/components/SpeechPlayer";
import FileToolUploader from "@/components/FileToolUploader";
import BuyMeACoffeeButton from "@/components/BuyMeACoffeeButton";

export const metadata: Metadata = {
  title:
    "تحويل النص إلى كلام أونلاين مجانًا (عربي، إنجليزي، فرنسي) | TextArabi",
  description:
    "استمع إلى النصوص العربية والإنجليزية والفرنسية وغيرها مباشرة في المتصفح عبر أداة تحويل النص إلى كلام المجانية على TextArabi مع تحكم بالسرعة وطبقة الصوت وبدون رفع بيانات.",
  alternates: {
    canonical: "https://textarabi.com/ar/tools/text-to-speech/",
  },
};

export default function ArabicTextToSpeechPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كيف تعمل أداة تحويل النص إلى كلام في المتصفح على TextArabi؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "تعتمد الأداة على واجهة Web Speech API المدمجة في المتصفح (speechSynthesis) داخل مكون يعمل على جهاز المستخدم، مما يتيح نطق النصوص محليًا دون إرسال نصوصك إلى خوادم خارجية.",
        },
      },
      {
        "@type": "Question",
        name: "هل تدعم الأداة اللغة العربية والإنجليزية والفرنسية ولغات أخرى؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، تعرض قائمة الأصوات الأصوات المتوفرة على نظام التشغيل أو المتصفح بما في ذلك العربية (ar-*) والإنجليزية (en-*) والفرنسية (fr-*) ولغات أخرى مع إمكانية ضبط السرعة وطبقة الصوت.",
        },
      },
      {
        "@type": "Question",
        name: "لماذا تختلف الأصوات المتاحة أو تظهر بعض اللغات أقل من غيرها؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "تعتمد أصوات speechSynthesis في المتصفح على الأصوات وحزم اللغات المثبتة في نظام التشغيل (مثل Windows أو macOS أو iOS أو Android) والمتصفح المستخدم.",
        },
      },
      {
        "@type": "Question",
        name: "كيف يمكن تحسين نطق النص العربي عند الاستماع إليه؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "قد تضطر محركات النطق إلى تخمين الحركات في النصوص غير المشكّلة، لذلك يساعد ضبط التشكيل أو تنظيف النص وتطبيعه مسبقًا على تحسين وضوح النطق للكلمات المتشابهة في الكتابة.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-10 pb-16" dir="rtl">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto px-4 mb-8 text-center sm:text-right">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-cairo mb-3">
          أداة تحويل النص إلى كلام أونلاين (عربي، إنجليزي، فرنسي)
        </h1>
        <p className="text-slate-600 font-tajawal text-base max-w-3xl">
          حوّل النصوص المكتوبة إلى صوت مسموع مباشرة في المتصفح للغة العربية
          والإنجليزية والفرنسية وغيرها مع التحكم في السرعة وطبقة الصوت وبدون رفع
          ملفات إلى خادم.
        </p>
      </div>

      {/* المكون التفاعلي الرئيسي */}
      <SpeechPlayer lang="ar" />

      {/* شريط سير العمل والتحرير */}
      <div className="max-w-5xl mx-auto px-4 mt-4">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 font-tajawal shadow-2xs">
          <span>
            <strong className="text-slate-900 font-cairo">
              تحتاج إلى تنظيف النص أو معالجة ترميزه قبل الاستماع؟
            </strong>{" "}
            استخدم أداة تطبيع النصوص العربية لإزالة الشوائب وتوحيد الصياغة.
          </span>
          <Link
            href="/ar/tools/arabic-text-normalizer/"
            className="shrink-0 text-blue-600 font-bold hover:text-blue-800 underline"
          >
            فتح أداة معالجة النصوص العربية &larr;
          </Link>
        </div>
      </div>

      {/* قسم تحميل الملفات النصية */}
      <section className="max-w-5xl mx-auto px-4 my-8">
        <FileToolUploader
          title="تحميل ملفات نصية للمراجعة والصياغة (.txt, .srt, .csv)"
          acceptedExtensions=".txt,.srt,.csv"
        />
      </section>

      <BuyMeACoffeeButton />

      {/* دليل تقني شامل لتحسين محركات البحث والإجابات */}
      <section className="max-w-5xl mx-auto px-4 mt-12 py-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold mb-4 font-cairo text-slate-900">
          تحويل النص إلى كلام في المتصفح: دعم اللغات وتدقيق النصوص العربية
          والمتعددة
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 font-tajawal space-y-6 text-base leading-relaxed">
          <p>
            تُعد قراءة المسودات بصوت مسموع من أسرع الطرق لاكتشاف الأخطاء
            الصياغية أو الكلمات الساقطة أو الجمل الثقيلة التي قد تمر دون انتباه
            أثناء القراءة الصامتة. وعند العمل بلغات متعددة مثل العربية
            والإنجليزية والفرنسية، فإن الاعتماد على برامج مكتبية ثقيلة أو خدمات
            مدفوعة لكل دقيقة قد يبطئ وتيرة التحرير والمراجعة اليومية.
          </p>
          <p>
            في شركة <strong>Freelance Web Design USA LLC</strong> نطور أدوات
            الويب لمنصة <strong>TextArabi</strong> بحيث تعمل محليًا داخل متصفح
            المستخدم قدر الإمكان، مما يحافظ على الخصوصية ويمنح استجابة سريعة دون
            إرسال النصوص إلى خوادم خارجية. ومع الاعتماد على واجهة{" "}
            <code>window.speechSynthesis</code> المدمجة في المتصفحات الحديثة،
            يمكنك اختبار النطق ومراجعة النصوص مباشرة في متصفحك مجانًا.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            1. آلية عمل النطق الصوتي في المتصفح عبر اللغات المختلفة
          </h3>
          <p>
            تستخدم الأداة واجهة <code>SpeechSynthesisUtterance</code> مع قراءة
            الأصوات المتاحة عبر <code>speechSynthesis.getVoices()</code>. ويمكن
            تحديد رمز اللغة المناسب لكل نطق—مثل <code>ar-SA</code> أو{" "}
            <code>ar-EG</code> للعربية، و<code>en-US</code> أو{" "}
            <code>en-GB</code> للإنجليزية، و<code>fr-FR</code> أو{" "}
            <code>fr-CA</code> للفرنسية—مع ضبط سرعة القراءة وطبقة الصوت.
          </p>
          <p>
            ونظرًا لأن المتصفح يستمد الأصوات من نظام التشغيل أو حزم اللغات
            المثبتة على الجهاز، فقد تختلف أسماء الأصوات وعددها بين أجهزة Windows
            و macOS و iOS و Android. لذلك يُنصح باختيار صوت يطابق لغة النص
            الفعلي حتى يطبق المحرك قواعد النطق والتشديد المناسبة لتلك اللغة.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            2. استخدامات عملية للنصوص العربية والإنجليزية والفرنسية
          </h3>
          <p>
            تساعد أداة تحويل النص إلى كلام في عدة مراحل من إعداد المحتوى
            والبرمجة:
          </p>
          <ul className="list-disc pr-6 space-y-2">
            <li>
              <strong>التدقيق اللغوي ومراجعة الترجمة:</strong> الاستماع إلى
              المقالات أو النصوص المترجمة بالعربية والإنجليزية والفرنسية بسرعة
              طبيعية أو أبطأ قليلًا (<code>0.8x–0.9x</code>) لاكتشاف ركاكة
              الصياغة.
            </li>
            <li>
              <strong>التعلم والممارسة السمعية:</strong> متابعة نطق الكلمات
              والعبارات في العربية أو الفرنسية أثناء قراءتها على الشاشة مع دعم
              التوجيه التلقائي للنص (<code>dir=&quot;auto&quot;</code>).
            </li>
            <li>
              <strong>إراحة العين أثناء مراجعة المسودات الطويلة:</strong>{" "}
              الاستماع إلى الشروحات أو الملاحظات البرمجية قبل نشرها أو تصديرها.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            3. التعامل مع النصوص الطويلة والتشكيل وتنظيف المحتوى
          </h3>
          <p>
            قد تتوقف بعض محركات النطق في المتصفح أو تقطع القراءة عند تمرير نصوص
            طويلة جدًا دفعة واحدة. لذلك يقوم المشغل بتقسيم النص إلى أجزاء
            متوازنة مع إتاحة أزرار <strong>إيقاف</strong> و
            <strong>مسح النص</strong> بشكل فوري ومستقر.
          </p>
          <ol className="list-decimal pr-6 space-y-2">
            <li>
              <strong>تنظيف النصوص وتطبيعها قبل القراءة:</strong> قد تحتوي
              النصوص المنسوخة من مواقع أو مستندات على رموز زائدة أو مسافات غير
              قياسية، ويمكن تمريرها أولًا عبر{" "}
              <Link
                href="/ar/tools/arabic-text-normalizer/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                أداة معالجة وتطبيع النصوص العربية
              </Link>{" "}
              لضمان نص نظيف ومرتب.
            </li>
            <li>
              <strong>مطابقة الصوت مع لغة الفقرة:</strong> عند الانتقال من نص
              عربي إلى نص إنجليزي أو فرنسي، اختر صوتًا يحمل رمز اللغة المناسب (
              <code>en</code> أو <code>fr</code> أو <code>ar</code>) للحصول على
              نطق أقرب للطبيعي.
            </li>
            <li>
              <strong>الربط مع بقية أدوات TextArabi:</strong> يمكنك الجمع بين
              هذه الأداة وباقي أدوات المنصة مثل{" "}
              <Link
                href="/ar/tools/arabic-keshida-generator/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                مولد الكشيدة والتطويل العربي
              </Link>
              ، و
              <Link
                href="/ar/tools/typing-test/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                اختبار سرعة الطباعة
              </Link>
              ، و
              <Link
                href="/ar/tools/rich-text-to-markdown/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                محول النصوص إلى Markdown
              </Link>
              .
            </li>
          </ol>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            أسئلة شائعة حول تحويل النص إلى كلام
          </h3>
          <div className="space-y-4 my-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                س: كيف تعمل أداة تحويل النص إلى كلام في المتصفح على TextArabi؟
              </h4>
              <p className="text-slate-600 text-sm">
                ج: تعتمد الأداة على واجهة Web Speech API المدمجة في المتصفح (
                <code>speechSynthesis</code>) داخل مكون يعمل على جهاز المستخدم،
                مما يتيح نطق النصوص محليًا دون إرسال نصوصك إلى خوادم خارجية.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                س: هل تدعم الأداة اللغة العربية والإنجليزية والفرنسية ولغات
                أخرى؟
              </h4>
              <p className="text-slate-600 text-sm">
                ج: نعم، تعرض قائمة الأصوات الأصوات المتوفرة على نظام التشغيل أو
                المتصفح بما في ذلك العربية (<code>ar-*</code>) والإنجليزية (
                <code>en-*</code>) والفرنسية (<code>fr-*</code>) ولغات أخرى مع
                إمكانية ضبط السرعة وطبقة الصوت.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                س: لماذا تختلف الأصوات المتاحة أو تظهر بعض اللغات أقل من غيرها؟
              </h4>
              <p className="text-slate-600 text-sm">
                ج: تعتمد أصوات <code>speechSynthesis</code> في المتصفح على
                الأصوات وحزم اللغات المثبتة في نظام التشغيل (مثل Windows أو
                macOS أو iOS أو Android) والمتصفح المستخدم.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                س: كيف يمكن تحسين نطق النص العربي عند الاستماع إليه؟
              </h4>
              <p className="text-slate-600 text-sm">
                ج: قد تضطر محركات النطق إلى تخمين الحركات في النصوص غير
                المشكّلة، لذلك يساعد ضبط التشكيل أو تنظيف النص وتطبيعه مسبقًا
                على تحسين وضوح النطق للكلمات المتشابهة في الكتابة.
              </p>
            </div>
          </div>

          <p className="mt-8 text-sm text-slate-500">
            للاطلاع على التوثيق التقني لواجهة النطق في المتصفح، راجع{" "}
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              مرجع Web Speech API على MDN
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
