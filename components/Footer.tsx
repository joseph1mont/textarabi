// file path: components/footer.tsx
import Link from "next/link";

interface FooterProps {
  lang?: "en" | "ar";
}

const TOOL_LINKS_EN = [
  { href: "/tools/code-unminifier/", label: "Code Unminifier" },
  { href: "/tools/typing-test/", label: "Typing Speed Test" },
  { href: "/tools/arabic-text-normalizer/", label: "Text Normalizer" },
  { href: "/tools/rich-text-to-markdown/", label: "Rich Text to Markdown" },
  { href: "/tools/ocr-scanner/", label: "OCR Scanner" },
  { href: "/tools/arabic-keshida-generator/", label: "Keshida Generator" },
  { href: "/tools/arabic-text-to-vector/", label: "Text to SVG Vector" },
  { href: "/tools/text-to-speech/", label: "Text to Speech" },
];

const TOOL_LINKS_AR = [
  { href: "/tools/code-unminifier/", label: "فك ضغط الكود" },
  { href: "/ar/tools/typing-test/", label: "اختبار سرعة الطباعة" },
  { href: "/ar/tools/arabic-text-normalizer/", label: "توحيد النص العربي" },
  {
    href: "/ar/tools/rich-text-to-markdown/",
    label: "تحويل النص إلى Markdown",
  },
  { href: "/ar/tools/ocr-scanner/", label: "المسح الضوئي OCR" },
  { href: "/ar/tools/arabic-keshida-generator/", label: "مولد الكشيدة" },
  { href: "/ar/tools/arabic-text-to-vector/", label: "تحويل النص لمتجه SVG" },
  { href: "/ar/tools/text-to-speech/", label: "تحويل النص إلى صوت" },
];

export default function Footer({ lang = "en" }: FooterProps) {
  const isRtl = lang === "ar";
  const toolLinks = isRtl ? TOOL_LINKS_AR : TOOL_LINKS_EN;
  const blogHref = isRtl
    ? "/ar/blog/unminify-webpage-view-source-html-nextjs-wordpress/"
    : "/blog/unminify-webpage-view-source-html-nextjs-wordpress/";
  const homeHref = isRtl ? "/ar/" : "/";

  return (
    <footer
      className="w-full bg-white border-t border-slate-200 mt-auto py-10 px-4"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-xs">
          {/* Brand & E-E-A-T Attribution */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-sm font-bold text-slate-800 font-cairo">
              {isRtl ? "تيكست عربي (TextArabi)" : "TextArabi"}
            </p>
            <p className="text-slate-600 font-tajawal leading-relaxed">
              {isRtl
                ? "أدوات برمجية ولغوية سريعة تعمل داخل المتصفح لتنسيق النصوص العربية، فك ضغط الأكواد، وتحسين تجربة النشر والسيو التقني."
                : "Fast, browser-based developer and typography utilities for formatting source code, normalizing text, and streamlining technical SEO and publishing workflows."}
            </p>
            <p className="text-slate-500 font-tajawal leading-relaxed">
              {isRtl ? (
                <>
                  هندسة وتطوير بواسطة{" "}
                  <a
                    href="https://freelancewebdesignusa.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-700 hover:text-blue-600 underline underline-offset-2"
                  >
                    Freelance Web Design USA LLC
                  </a>
                  .
                </>
              ) : (
                <>
                  Engineered by{" "}
                  <a
                    href="https://freelancewebdesignusa.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-700 hover:text-blue-600 underline underline-offset-2"
                  >
                    Freelance Web Design USA LLC
                  </a>
                  .
                </>
              )}
            </p>
          </div>

          {/* All 8 Tools Links */}
          <div className="md:col-span-5 space-y-2.5">
            <h3 className="font-bold text-slate-800 font-cairo">
              {isRtl ? "جميع الأدوات" : "All Tools"}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-slate-500 font-tajawal">
              {toolLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides & Legal Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-bold text-slate-800 font-cairo">
              {isRtl ? "الدلائل والسياسات" : "Resources & Legal"}
            </h3>
            <ul className="space-y-2 text-slate-500 font-tajawal">
              <li>
                <Link
                  href={homeHref}
                  className="hover:text-blue-600 transition-colors"
                >
                  {isRtl ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link
                  href={blogHref}
                  className="hover:text-blue-600 transition-colors"
                >
                  {isRtl ? "دليل فك ضغط view-source" : "View-Source HTML Guide"}
                </Link>
              </li>
              <li>
                <Link
                  href={isRtl ? "/ar/about/" : "/about/"}
                  className="hover:text-blue-600 transition-colors"
                >
                  {isRtl ? "من نحن" : "About"}
                </Link>
              </li>
              <li>
                <Link
                  href={isRtl ? "/ar/privacy-policy/" : "/privacy-policy/"}
                  className="hover:text-blue-600 transition-colors"
                >
                  {isRtl ? "سياسة الخصوصية" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link
                  href={isRtl ? "/ar/terms/" : "/terms/"}
                  className="hover:text-blue-600 transition-colors"
                >
                  {isRtl ? "شروط الخدمة" : "Terms of Service"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-medium">
          <span>
            {isRtl
              ? "© 2026 تيكست عربي (TextArabi). جميع الحقوق محفوظة."
              : "© 2026 TextArabi. All rights reserved."}
          </span>
          <span>
            {isRtl
              ? "معالجة فورية وآمنة داخل المتصفح"
              : "100% Client-Side Browser Utilities"}
          </span>
        </div>
      </div>
    </footer>
  );
}
