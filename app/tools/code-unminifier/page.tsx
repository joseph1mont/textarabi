// file path: app/tools/code-unminifier/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import CodeUnminifierWorkspace from "@/components/CodeUnminifierWorkspace";

const SITE_URL = "https://textarabi.com";

export const metadata: Metadata = {
  title:
    "Online Code Unminifier & View-Source Beautifier (HTML, JS, CSS, JSON) | TextArabi",
  description:
    "Instantly unminify single-line webpage view-source HTML, compressed JavaScript bundles, CSS stylesheets, and JSON payloads in your browser. 100% client-side, fast, and UTF-8 safe.",
  alternates: {
    canonical: `${SITE_URL}/tools/code-unminifier/`,
    languages: {
      en: `${SITE_URL}/tools/code-unminifier/`,
      ar: `${SITE_URL}/ar/tools/code-unminifier/`,
    },
  },
};

export default function CodeUnminifierEnPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Online Code Unminifier & View-Source Beautifier",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any (Web Browser)",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Browser-based code unminifier and formatter for single-line view-source HTML, minified JavaScript, CSS, and JSON.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I unminify single-line view-source HTML from Next.js or WordPress?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Open view-source: followed by the webpage URL in Chrome, Edge, or Firefox, press Ctrl+A and Ctrl+C to copy the compressed single-line markup, then click Paste & Format in our workspace to indent the DOM tree instantly.",
          },
        },
        {
          "@type": "Question",
          name: "Is my source code uploaded to a remote server when formatting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. All parsing and indentation run 100% locally inside your browser memory using client-side JavaScript. Proprietary templates, staging HTML, and API payloads never leave your device.",
          },
        },
        {
          "@type": "Question",
          name: "Does this code beautifier preserve UTF-8 and international characters?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Unlike older formatters that convert non-Latin strings into escaped Unicode sequences, our formatter preserves native UTF-8 text, RTL attributes, and JSON-LD schema strings cleanly.",
          },
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 pt-10 pb-16" dir="ltr">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto px-4 mb-8 text-center sm:text-left">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-cairo mb-3">
          Online Code Unminifier &amp; View-Source Beautifier
        </h1>
        <p className="text-slate-600 font-tajawal text-base max-w-3xl">
          Decompress single-line webpage view-source HTML, minified JavaScript
          bundles, CSS stylesheets, and raw JSON payloads into clean, indented
          code—100% client-side in your browser.
        </p>
      </div>

      {/* Primary Workspace */}
      <CodeUnminifierWorkspace lang="en" />

      {/* High-CTR Tier-1 Web Development & Speed Optimization Callout */}
      <div className="max-w-5xl mx-auto px-4 mt-4">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 font-tajawal shadow-2xs">
          <span>
            <strong className="text-slate-900 font-cairo">
              Debugging slow Core Web Vitals or bloated HTML/JS bundles?
            </strong>{" "}
            Our US engineering team optimizes Next.js, React, and WordPress
            sites for 99+ PageSpeed scores.
          </span>
          <a
            href="https://freelancewebdesignusa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-blue-600 font-bold hover:text-blue-800 underline"
          >
            Get a Free Site Audit &rarr;
          </a>
        </div>
      </div>

      {/* Technical SEO & Developer Guide */}
      <section className="max-w-5xl mx-auto px-4 mt-12 py-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold mb-4 font-cairo text-slate-900">
          Inspecting Minified Production Code in Modern Web Frameworks
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 font-tajawal space-y-6 text-base leading-relaxed">
          <p>
            Modern build pipelines—including Next.js App Router, Vite, Webpack,
            and WordPress caching plugins—strip whitespace and line breaks to
            shrink Time to First Byte (TTFB). While minification improves
            network transfer speed, reading a 150 KB single-line{" "}
            <code className="px-1.5 py-0.5 bg-slate-200/70 rounded text-sm">
              view-source:
            </code>{" "}
            document during technical SEO audits or DOM debugging is nearly
            impossible without re-indenting the markup.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            1. Unminify Webpage View-Source HTML &amp; Inline Hydration Scripts
          </h3>
          <p>
            Production React and Next.js pages embed inline script tags, preload
            links, and metadata inside a single unbroken line. Paste any copied{" "}
            <code className="px-1.5 py-0.5 bg-slate-200/70 rounded text-sm">
              view-source:
            </code>{" "}
            output into the workspace above to separate nested tags, attributes,
            and inline scripts into a structured hierarchy. If you need to
            extract clean documentation or article text from raw HTML, pass the
            markup through our{" "}
            <Link
              href="/tools/rich-text-to-markdown/"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              Rich Text &amp; HTML to Markdown Converter
            </Link>
            .
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            2. Beautify Minified CSS, JavaScript &amp; Schema.org JSON-LD
          </h3>
          <p>
            Switch between HTML, JavaScript, CSS, and JSON modes—or rely on
            automatic syntax detection—to format third-party widgets, audit
            structured data scripts, and inspect stylesheet rules. For
            multilingual websites, the formatter preserves native UTF-8 strings
            without escaping characters. You can also validate complex UTF-8
            strings and byte lengths using our{" "}
            <Link
              href="/tools/arabic-text-normalizer/"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              Text Normalizer &amp; JSON Suite
            </Link>
            .
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            Frequently Asked Questions (FAQ)
          </h3>
          <div className="space-y-4 my-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: How do I unminify single-line view-source HTML from Next.js
                or WordPress?
              </h4>
              <p className="text-slate-600 text-sm">
                A: Open{" "}
                <code className="px-1 py-0.5 bg-slate-100 rounded">
                  view-source:https://your-site.com
                </code>{" "}
                in Chrome or Edge, press <strong>Ctrl+A</strong> and{" "}
                <strong>Ctrl+C</strong>, and click{" "}
                <strong>Paste &amp; Format</strong> in the tool above.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: Is my source code uploaded to a remote server when
                formatting?
              </h4>
              <p className="text-slate-600 text-sm">
                A: No. Formatting runs 100% locally inside your browser memory.
                Proprietary templates, staging HTML, and API responses never
                leave your device.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: Does this code beautifier preserve UTF-8 and international
                characters?
              </h4>
              <p className="text-slate-600 text-sm">
                A: Yes. Unlike legacy tools that escape non-ASCII text into
                hexadecimal sequences, our engine keeps UTF-8 characters and
                right-to-left attributes intact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
