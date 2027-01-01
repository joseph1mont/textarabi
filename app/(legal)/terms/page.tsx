// file path: app/%28legal%29/terms/page.tsx
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Scale,
  ShieldAlert,
  FileText,
  Ban,
  FileCheck,
  Mail,
} from "lucide-react";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "Terms of Service | TextArabi",
  description:
    "Read the Terms of Service for TextArabi. Learn about user responsibilities, client-side resource limitations, and licensing rules.",
  alternates: getPageAlternates("/terms/", "en"),
};

export default function TermsOfServiceEN() {
  const lastUpdated = "November 15, 2026";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Terms of Service | TextArabi",
      description:
        "Terms of Service governing the use of TextArabi web utilities, licensing, and client-side processing.",
      url: "https://textarabi.com/terms",
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://textarabi.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Terms of Service",
          item: "https://textarabi.com/terms",
        },
      ],
    },
  ];

  return (
    <div
      className="w-full bg-slate-50/60 min-h-screen flex flex-col font-sans text-slate-800"
      dir="ltr"
    >
      {/* Schema.org Structured Data */}
      {jsonLd.map((schema, index) => (
        <script
          key={`terms-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* MAIN CONTENT HERO */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 md:py-10">
        <div className="mb-8">
          <Link
            href="/"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-[4px]" />
            <span>Back to Application</span>
          </Link>
        </div>

        <article className="bg-white border border-slate-200 rounded-2xl shadow-xs p-6 md:p-10 space-y-8">
          {/* Document Header */}
          <div className="border-b border-slate-100 pb-6">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Terms of Service
            </h1>
            <p className="text-xs font-medium text-slate-400">
              Last Updated: {lastUpdated}
            </p>
          </div>

          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            Welcome to TextArabi, accessible from{" "}
            <Link
              href="https://textarabi.com"
              className="text-blue-600 hover:underline"
            >
              textarabi.com
            </Link>{" "}
            and operated by Freelance Web Design USA LLC. By accessing or using
            our website and client-side platform engines, you agree to be bound
            by these Terms of Service. If you do not agree to all of these
            terms, do not access or use our web utilities.
          </p>

          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Scale className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>1. Agreement to Terms</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              These Terms constitute a legally binding agreement made between
              you, whether personally or on behalf of an entity, and Freelance
              Web Design USA LLC concerning your access to and use of TextArabi.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              You agree that by accessing the site, you have read, understood,
              and agreed to be bound by all of these terms.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <FileText className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>2. Intellectual Property Rights &amp; Licensing</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              Unless otherwise indicated, the site, including all source code,
              databases, functionality, software, website designs, text,
              photographs, and graphics (collectively, the &quot;Content&quot;)
              and associated trademarks and logos are owned or controlled by us
              and protected by copyright and trademark laws.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              Our tools are provided to you &quot;AS IS&quot; for your personal
              informational and functional development use only.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Ban className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>3. Prohibited Activities</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              You may not access or use the site for any purpose other than that
              for which we make the platform available. Prohibited activities
              include systematically retrieving data or script assets to compile
              a database or software application without written permission.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              Additional violations include bypassing client-side security
              layers or overloading browser engine scripts with malicious
              automated scraping loops.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <ShieldAlert className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>4. Disclaimer of Warranties &amp; Limitation of Liability</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              This site is provided on an AS-IS and AS-AVAILABLE basis. Your use
              of the site and our tools is at your sole risk. To the fullest
              extent permitted by law, we disclaim all warranties, express or
              implied, in connection with the site and your use thereof.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              We make no warranties or representations about the accuracy or
              completeness of the site’s formatting outputs, engine parsing
              results, or layouts.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <FileCheck className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>5. Modifications and Site Interruptions</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              We reserve the right to change, modify, or remove the contents of
              the site at any time or for any reason at our sole discretion
              without notice. We also reserve the right to modify or discontinue
              all or part of the tools without notice at any time.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              We will not be liable to you or any third party for any
              modification, suspension, or discontinuance of the site.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3 border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Mail className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>6. Governing Law &amp; Contact Information</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              These Terms of Service are governed by and construed in accordance
              with applicable laws. If you have any questions regarding these
              terms, please reach out via our{" "}
              <Link href="/about" className="text-blue-600 hover:underline">
                About &amp; Publisher Information page
              </Link>{" "}
              or through our corporate portal at{" "}
              <Link
                href="https://freelancewebdesignusa.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                freelancewebdesignusa.com
              </Link>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
