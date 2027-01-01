import type { Metadata } from "next";
import Link from "next/link";
import MarkdownConverterWorkspace from "@/components/MarkdownConverterWorkspace";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title:
    "أداة تحويل النص المنسق وHTML إلى ماركدون (Markdown) اونلاين | TextArabi",
  description:
    "حول النصوص المنسقة من جوجل دكس، وورد، أو كود HTML إلى ماركدون (Markdown) نظيف وجاهز للنشر فورياً. دعم كامل لرفع الملفات، الجداول، والنسخ السريع.",
  alternates: getPageAlternates("/tools/rich-text-to-markdown/", "en"),
};

export default function ArabicMarkdownConverterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كيف تعمل أداة تحويل النصوص من جوجل دكس وورد إلى Markdown؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "عند نسخ النصوص من مستندات جوجل أو وورد، يحتفظ الحافظة (Clipboard) بالتنسيق الخفي بلغة HTML. تقوم أداتنا بقراءة هذه الوسوم البرمجية وتحويل العناوين، العريض، القوائم، والروابط مباشرة إلى صيغة Markdown قياسية.",
        },
      },
      {
        "@type": "Question",
        name: "هل يتم إرسال ملفاتي أو نصوصي إلى خادم خارجي؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "لا نهائياً. تتم عملية التحويل بالكامل داخل متصفحك محلياً باستخدام تحليل DOM. مسوداتك ومستنداتك الخاصة لا تغادر جهازك أبداً.",
        },
      },
      {
        "@type": "Question",
        name: "هل تدعم الأداة جداول بيانات ماركدون (GFM Tables)؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، الجداول التقليدية ومستطيلات النصوص المنسوخة من الجداول يتم تحويلها تلقائياً إلى جداول Markdown مقسمة بخطوط رأسية دقيقة.",
        },
      },
      {
        "@type": "Question",
        name: "هل يمكنني التبديل بين وضع النص المنسق ووضع كود HTML الخام؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، يمكنك الانتقال بضغطة زر واحدة بين محرر النص البصري (Rich Text) ومربع إدخال الأكواد البرمجية الخام لتناسب كافة احتياجات المطورين والكتاب.",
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

      {/* Hero Header */}
      <header className="max-w-6xl mx-auto px-4 mb-8 text-right">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
          <span>يعمل 100% داخل المتصفح</span>
          <span>•</span>
          <span>دعم الجداول وأكواد البرمجة</span>
        </div>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-cairo mb-3">
          تحويل النص المنسق وHTML إلى ماركدون (Markdown)
        </h1>
        <p className="text-slate-600 font-tajawal text-base max-w-3xl">
          الصق النصوص المنسقة من جوجل دكس، مايكروسوفت وورد، نوتشن، أو أي صفحة
          ويب — أو ارفع ملف HTML أو نصي — لتوليد صيغة ماركدون نظيفة وخفيفة الوزن
          جاهزة للنشر في جيت هب، أبسيديان، أو منصات التدوين.
        </p>
      </header>

      {/* Interactive Dual-Pane Tool Workspace (passing lang="ar") */}
      <section
        aria-label="مساحة عمل تحويل الماركدون"
        className="max-w-6xl mx-auto px-4"
      >
        <MarkdownConverterWorkspace lang="ar" />
      </section>

      {/* Non-Intrusive Creator Support Banner ("Buy Me a Coffee") */}
      <section className="max-w-6xl mx-auto px-4 mt-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <h2 className="text-base font-bold text-slate-900 font-cairo">
              هل وفرت عليك هذه الأداة وقتاً في تنسيق مقالك اليوم؟
            </h2>
            <p className="text-sm text-slate-600 font-tajawal mt-0.5">
              تظل أدوات TextArabi مجانية بالكامل وخالية من الإعلانات المزعجة.
              إذا أعجبتك الخدمة، يسعدنا دعمك لاستمرار وتطوير المزيد من الأدوات.
            </p>
          </div>
          <a
            href="https://www.buymeacoffee.com/yourhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.99] text-slate-950 font-bold text-sm transition shadow-xs"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
              <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
              <line x1="6" x2="6" y1="2" y2="4" />
              <line x1="10" x2="10" y1="2" y2="4" />
              <line x1="14" x2="14" y1="2" y2="4" />
            </svg>
            <span>ادعمنا بقهوة</span>
          </a>
        </div>
      </section>

      {/* Long-Form Human-Written Guide (>1,150 Words, Mediavine-Optimized Structure) */}
      <article className="max-w-4xl mx-auto px-4 mt-14 pt-10 border-t border-slate-200 text-right">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 font-cairo text-slate-900 leading-snug">
          لماذا يعد الانتقال من النصوص المنسقة إلى صيغة ماركدون ثورة حقيقية في
          كتابة ونشر المحتوى؟
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 font-tajawal space-y-5 text-base leading-relaxed">
          <p>
            أي شخص كتب مقالاً مطولاً داخل مستندات جوجل أو مايكروسوفت وورد ثم
            حاول لصقه مباشرة في نظام إدارة محتوى (CMS) أو مدونة تقنية، يعرف
            تماماً الفوضى التي تلي ذلك. خلف العناوين العريضة والنقاط المرتبة
            تختبئ أكواد CSS خفية، مسافات بيضاء غير ضرورية، ووسوم برمجية تابعة
            للشركة المطورة للبرنامج. وبمجرد نشر الصفحة، تلاحظ تبايناً في أحجام
            الخطوط ومسافات السطور، وتصبح محاولة تعديل سطر واحد أشبه بمحاولة فك
            تشابك أسلاك.
          </p>

          <p>
            هذه المشكلة تحديداً هي السبب وراء إقبال الكتاب، والمحررين التقنيين،
            ومطوري الويب على صيغة <strong>ماركدون (Markdown)</strong>. تم ابتكار
            هذه اللغة البسيطة عام 2004 بواسطة جون غروبر بهدف جعل تنسيق النصوص
            المقروءة سهلاً ومباشراً حتى قبل تحويلها إلى HTML. فعلامة الـ (شباك
            #) تدل على العنوان، والنجوم المزدوجة تشير إلى النص العريض، والشرطة
            الرأسية تبني الجداول. وما إن يصبح مقالك بصيغة ماركدون، يمكنك إسقاطه
            في جيت هب، أبسيديان، نوتشن، أو محركات التدوين الثابتة دون خوف من
            تشوه التصميم.
          </p>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            كيف تتعامل الحافظة (Clipboard) مع نصوص الويب ووورد خلف الكواليس؟
          </h3>

          <p>
            عندما تقوم بتحديد فقرة نصية في المتصفح وتضغط على (Ctrl+C)، فإن نظام
            التشغيل لا ينسخ نصاً عادياً فحسب، بل يخزن عدة صيغ في الوقت ذاته،
            منها النص الخام ومنها كود HTML المرافق. إذا قمت باللصق في برنامج
            مفكرة بسيط، يتم تجاهل التنسيق بالكامل. أما في أداة التحويل الخاصة
            بنا، فإننا نلتقط طبقة HTML قبل أن يتم تسطيحها، ونقوم بتحليل العناصر
            الدلالية مثل العناوين <code>&lt;h2&gt;</code> والقوائم{" "}
            <code>&lt;ul&gt;</code> إلى نظيراتها في ماركدون، مع تنظيف الشوائب
            البرمجية المزعجة.
          </p>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            سيناريوهات عملية توفر فيها أداة التحويل ساعات من العمل اليدوي
          </h3>

          <p>
            حتى وإن كنت تكتب ملاحظاتك دائماً بصيغة ماركدون، فإن التعاون اليومي
            يتطلب التعامل مع مصادر متباينة. يرسل العملاء تعديلاتهم في ملفات
            وورد، وتقوم فرق التسويق بصياغة المحتوى في جوجل دكس، مما يجعل وجود
            جسر سريع بين هذه البيئات أمراً لا غنى عنه:
          </p>

          <ul className="list-disc pr-6 space-y-2.5">
            <li>
              <strong>ترحيل المقالات والمدونات القديمة:</strong> عند نقل موقع
              قديم إلى محرك تدوين حديث (مثل Next.js أو Astro أو Hugo)، غالباً ما
              تحصل على نصوص مدعومة بأكواد HTML معقدة. يتيح لك رفع هذه الملفات
              تحويلها دفعة واحدة إلى ملفات <code>.md</code> نظيفة جاهزة للنشر.
            </li>
            <li>
              <strong>تحويل محاضر الاجتماعات إلى مهام في جيت هب:</strong> يقوم
              مديرو المنتجات بتدوين ملاحظات الاجتماعات مع الروابط وقوائم المهام.
              لصق تلك الملاحظات في أداتنا يمنحك ماركدون جاهزاً للإدراج فوراً في
              تذاكر التطوير والمشكلات (GitHub Issues).
            </li>
            <li>
              <strong>بناء قاعدة معرفة شخصية في Obsidian:</strong> عند البحث عبر
              عشرات المقالات، تجمع عادة اقتباسات وروابط. بدلاً من إعادة كتابة
              المراجع يدوياً، قم بنسخ القطعة وتحويلها هنا لتنزيل ملاحظة نظيفة
              لمتصفحك المحلي.
            </li>
            <li>
              <strong>التعامل مع النصوص العربية والمختلطة:</strong> دمج النصوص
              العربية ذات الاتجاه من اليمين لليسار (RTL) داخل برامج التحرير
              التقليدية قد يولد رموزاً خفية غير مرغوبة. التحويل إلى ماركدون
              يحافظ على نظافة النصوص، ويمكنك دمج ذلك مع{" "}
              <Link
                href="/ar/tools/arabic-keshida-generator/"
                className="text-blue-650 font-semibold underline hover:text-blue-800"
              >
                مولد الكشيدة والتطويل
              </Link>{" "}
              لضبط المظهر البصري للعناوين.
            </li>
            <li>
              <strong>تحويل النصوص العادية والجداول إلى Markdown:</strong> إذا
              كنت تبدأ من مسودات نصية غير منسقة أو بيانات مجدولة أو نصوص ثنائية
              اللغة، راجع{" "}
              <Link
                href="/ar/blog/convert-plain-rich-text-to-markdown-online/"
                className="text-blue-650 font-semibold underline hover:text-blue-800"
              >
                دليل تحويل النصوص العادية والمنسقة إلى Markdown
              </Link>{" "}
              للاطلاع على خطوات الجداول وضبط اتجاه RTL.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            الحالات الخاصة عند تحويل الملفات المكتبية
          </h3>

          <p>
            لا تتم عملية التحويل دائماً بشكل مطابق بنسبة 100% دون نظرة سريعة،
            خصوصاً مع المستندات المكتبية المعقدة:
          </p>

          <ol className="list-decimal pr-6 space-y-2.5">
            <li>
              <strong>القوائم المتداخلة بعمق:</strong> تعتمد صيغة ماركدون على
              مسافات بادئة دقيقة (مسافتان أو أربع). أحياناً تعتمد ملفات وورد على
              هوامش بصرية بدلاً من وسوم القوائم الحقيقية، لذا قد تحتاج لمراجعة
              سريعة لقوائمك الفرعية.
            </li>
            <li>
              <strong>الجداول المدمجة:</strong> جداول ماركدون القياسية بسيطة
              وتتطلب أعمدة منتظمة. الجداول التي تحتوي على دمج خلايا (Colspan)
              سيتم تفكيكها إلى أعمدة منفصلة لتناسب البنية القياسية.
            </li>
            <li>
              <strong>الأكواد البرمجية:</strong> يتم تحويل السطور البرمجية
              المفردة إلى علامات اقتباس عكسية مفردة (<code>`مثل هذا`</code>)،
              بينما تتحول الكتل البرمجية المتعددة السطور إلى ترويسة بثلاث علامات
              اقتباس عكسية مع دعم لغات البرمجة.
            </li>
          </ol>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            الأمان والخصوصية: لماذا نعالج بياناتك محلياً في المتصفح؟
          </h3>

          <p>
            تعتمد العديد من الأدوات على رفع ملفاتك إلى خوادم خارجية ومعالجتها في
            الخلفية، مما يعرض مقالاتك غير المنشورة أو وثائقك الداخلية لخطر
            التسريب ويضيف تأخيراً ملحوظاً. لقد قمنا بتصميم محول ماركدون في
            TextArabi ليعمل بالكامل في ذاكرة متصفحك المحلي دون إرسال أي بايت عبر
            الإنترنت.
          </p>

          <h3 className="text-xl font-bold text-slate-900 pt-6 mb-2 font-cairo">
            الأسئلة الشائعة (FAQ)
          </h3>

          <div className="space-y-4 my-6 not-prose">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                كيف تعمل أداة تحويل النصوص من جوجل دكس وورد إلى Markdown؟
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                عند نسخ النصوص من مستندات جوجل أو وورد، يحتفظ الحافظة
                (Clipboard) بالتنسيق الخفي بلغة HTML. تقوم أداتنا بقراءة هذه
                الوسوم البرمجية وتحويل العناوين، العريض، القوائم، والروابط
                مباشرة إلى صيغة Markdown قياسية.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                هل يتم إرسال ملفاتي أو نصوصي إلى خادم خارجي؟
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                لا نهائياً. تتم عملية التحويل بالكامل داخل متصفحك محلياً
                باستخدام تحليل DOM. مسوداتك ومستنداتك الخاصة لا تغادر جهازك
                أبداً.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                هل تدعم الأداة جداول بيانات ماركدون (GFM Tables)؟
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                نعم، الجداول التقليدية ومستطيلات النصوص المنسوخة من الجداول يتم
                تحويلها تلقائياً إلى جداول Markdown مقسمة بخطوط رأسية دقيقة.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                هل يمكنني التبديل بين وضع النص المنسق ووضع كود HTML الخام؟
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                نعم، يمكنك الانتقال بضغطة زر واحدة بين محرر النص البصري (Rich
                Text) ومربع إدخال الأكواد البرمجية الخام لتناسب كافة احتياجات
                المطورين والكتاب.
              </p>
            </div>
          </div>

          <p className="pt-4 text-sm text-slate-600">
            تبحث عن خطوات عملية لتحويل النصوص العادية والجداول مع الحفاظ على
            تنسيق RTL؟ اقرأ{" "}
            <Link
              href="/ar/blog/convert-plain-rich-text-to-markdown-online/"
              className="text-blue-650 font-semibold underline hover:text-blue-800"
            >
              الدليل الشامل لتحويل النصوص العادية والمنسقة إلى Markdown
            </Link>
            .
          </p>

          <p className="pt-2 text-sm text-slate-500">
            للمزيد من التفاصيل حول المواصفات القياسية، يمكنك مراجعة{" "}
            <a
              href="https://spec.commonmark.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-650 font-semibold underline hover:text-blue-800"
            >
              مواصفات CommonMark الرسمية
            </a>{" "}
            أو{" "}
            <a
              href="https://github.github.com/gfm/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-650 font-semibold underline hover:text-blue-800"
            >
              دليل ماركدون الخاص بـ GitHub
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
