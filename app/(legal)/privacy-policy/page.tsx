// file path: app/%28legal%29/privacy-policy/page.tsx
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ShieldCheck,
  Cookie,
  Eye,
  Scale,
  Megaphone,
  Mail,
  UserCheck,
} from "lucide-react";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "Privacy Policy | TextArabi",
  description:
    "Read the Privacy Policy for TextArabi. Learn how we handle information, our adherence to client-side privacy, and Google AdSense compliance rules.",
  alternates: getPageAlternates("/privacy-policy/", "en"),
};

export default function PrivacyPolicyEN() {
  const lastUpdated = "November 15, 2026";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "PrivacyPolicy",
      name: "Privacy Policy | TextArabi",
      description:
        "Privacy policy outlining data collection, client-side processing, and third-party advertising practices.",
      url: "https://textarabi.com/privacy-policy",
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
          name: "Privacy Policy",
          item: "https://textarabi.com/privacy-policy",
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
          key={`privacy-jsonld-${index}`}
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
              Privacy Policy
            </h1>
            <p className="text-xs font-medium text-slate-400">
              Last Updated: {lastUpdated}
            </p>
          </div>

          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            At TextArabi, accessible from{" "}
            <Link
              href="https://textarabi.com"
              className="text-blue-600 hover:underline"
            >
              textarabi.com
            </Link>{" "}
            and operated by Freelance Web Design USA LLC, the privacy of our
            visitors is one of our primary commitments. This Privacy Policy
            outlines the types of information collected and recorded by
            TextArabi and how we use it in compliance with web monetization
            networks and advertising partners, including Google AdSense and
            Mediavine (Journey).
          </p>

          {/* Quick Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">
                  Local Processing
                </h3>
                <p className="text-xs text-slate-500 leading-normal">
                  Your text inputs remain client-side inside your browser
                  engine. We do not store or transmit your processed text.
                </p>
              </div>
            </div>
            <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0">
                <Cookie className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">
                  Advertising &amp; Analytics Cookies
                </h3>
                <p className="text-xs text-slate-500 leading-normal">
                  Standard ad and engagement cookies serve contextual ads and
                  measure site performance based on consent preferences.
                </p>
              </div>
            </div>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>1. Client-Side Runtime &amp; Parsing Data</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              TextArabi operates as a client-side layout and linguistic
              processing utility. Content strings, regular expression matches,
              diacritic adjustments, and text inputs supplied inside our active
              tools run entirely inside your local browser sandbox runtime.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              We do not transmit, log, or persist your text manipulations across
              any external servers or database infrastructures.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Cookie className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>2. Log Files and Analytical Cookies</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              TextArabi follows standard industry procedures for server log
              files and aggregated web analytics. The information collected
              includes internet protocol (IP) addresses, browser type, Internet
              Service Provider (ISP), date and time stamps, referring and exit
              pages, and interaction metrics.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              This data is not linked to personally identifiable information. We
              use it strictly to analyze traffic trends, maintain Core Web
              Vitals performance, administer the platform, and understand
              aggregated audience demographics.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Eye className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>3. Google DoubleClick DART Cookie &amp; AdSense</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              Google is one of the third-party advertising vendors on our site.
              It uses cookies, known as DART cookies, to serve ads to site
              visitors based upon their visit to textarabi.com and other
              websites on the internet.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              Visitors may decline the use of DART cookies by visiting the
              Google Ad and Content Network Privacy Policy at:{" "}
              <Link
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                https://policies.google.com/technologies/ads
              </Link>
              .
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Megaphone className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>4. Mediavine, Journey &amp; Grow Programmatic Advertising</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              TextArabi partners with Mediavine (including Journey by Mediavine
              and Grow) to manage third-party interest-based advertising and
              audience engagement tools. Mediavine and its advertising partners
              may use first- and third-party cookies, web beacons, and local
              storage identifiers to collect non-personally identifiable
              information—such as IP address, device type, operating system, and
              browsing activity—to deliver relevant advertisements.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              Where required by law (including the EEA, UK, and applicable US
              states), consent is managed through our Consent Management
              Platform (CMP). You can learn more about Mediavine&apos;s data
              collection practices and opt-out choices at{" "}
              <Link
                href="https://www.mediavine.com/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                https://www.mediavine.com/privacy-policy/
              </Link>
              .
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Scale className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>5. Third-Party Privacy Policies &amp; Cookie Controls</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              TextArabi&apos;s Privacy Policy does not apply to external
              advertisers or third-party websites. We advise you to consult the
              respective Privacy Policies of third-party ad servers for detailed
              information on their practices and opt-out instructions.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              You can also disable or clear cookies at any time through your
              individual web browser settings.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <UserCheck className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>6. CCPA &amp; GDPR Data Protection Rights</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              We ensure you are fully aware of your data protection rights under
              GDPR and CCPA/CPRA. Every user is entitled to request access to,
              rectification of, or erasure of personal data, as well as the
              right to restrict or object to processing and the right to data
              portability.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              We respond to all verified privacy requests within 30 days.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3 border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
              <Mail className="w-5 h-5 text-blue-600 shrink-0" />
              <h2>7. Contact Information</h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed pl-7">
              If you have questions about this Privacy Policy or wish to
              exercise your data protection rights, please reach out through our{" "}
              <Link href="/about" className="text-blue-600 hover:underline">
                About &amp; Publisher Information page
              </Link>{" "}
              or via our corporate portal at{" "}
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
