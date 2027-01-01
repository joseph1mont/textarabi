// file path: app/about/page.tsx
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "About | Eng. Joseph Thomas",
  description:
    "Meet Eng. Joseph Thomas, a CS Engineer with 25+ years of experience in SEO, web development, and former IT instructor at Aleppo University.",
  alternates: getPageAlternates("/about/", "en"),
};

export default function AboutEN() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: "About Eng. Joseph Thomas",
      url: "https://textarabi.com/about",
      mainEntity: {
        "@type": "Person",
        name: "Eng. Joseph Thomas",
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
          name: "Home",
          item: "https://textarabi.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://textarabi.com/about",
        },
      ],
    },
  ];

  return (
    <article className="max-w-4xl mx-auto px-4 py-12 font-sans">
      {/* Schema.org Structured Data */}
      {jsonLd.map((schema, index) => (
        <script
          key={`about-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm">
        <h1 className="text-3xl md:text-4xl font-black mb-6 text-slate-900 tracking-tight">
          About Eng. Joseph Thomas
        </h1>

        <p className="text-lg text-slate-700 mb-4 leading-relaxed">
          I am Eng. Joseph Thomas, a Computer Science Engineer and graduate of
          Aleppo University. With a professional career spanning over 25 years,
          I have been deeply immersed in full-stack software development, web
          engineering, and search engine optimization since 1999.
        </p>

        <p className="text-lg text-slate-700 mb-6 leading-relaxed">
          My professional journey includes serving as an IT instructor at Aleppo
          University, where I taught foundational and advanced programming
          concepts to the next generation of software engineers. Later academic
          and professional experiences at Concordia University in Montreal
          further broadened my perspective on multilingual and cross-cultural
          digital architectures.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-slate-900 mt-8">
          Technical & Linguistic Expertise
        </h2>

        <p className="text-slate-700 mb-4 leading-relaxed">
          TextArabi.com was built to solve complex hurdles in Arabic typography,
          unicode normalization, and web performance. My core engineering focus
          areas include:
        </p>

        <ul className="list-disc pl-6 space-y-3 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>Academic Background:</strong> Former IT Instructor at Aleppo
            University holding a Bachelor of Science in Computer Science.
          </li>
          <li>
            <strong>Software & Web Engineering:</strong> Advanced mastery of
            full-stack architectures, Next.js, React, database management, and
            enterprise API synchronization.
          </li>
          <li>
            <strong>Arabic Linguistic Processing:</strong> Algorithmic text
            shaping, diacritics (Tashkeel) handling, Keshida/Tatweel spacing
            rules, and Right-to-Left (RTL) rendering optimization.
          </li>
          <li>
            <strong>Performance & SEO:</strong> Core Web Vitals optimization,
            advanced Schema markup implementation, and rigorous technical SEO
            audits.
          </li>
        </ul>

        <h2 className="text-2xl font-bold mb-4 text-slate-900 mt-8">
          Editorial Integrity & Accuracy Standards
        </h2>

        <p className="text-slate-700 mb-4 leading-relaxed">
          Every tool, converter, and technical guide published on TextArabi is
          meticulously tested against real-world developer workflows. We adhere
          to strict engineering and editorial standards to ensure that code
          snippets, normalization algorithms, and OCR utilities deliver exact,
          reliable results.
        </p>

        <p className="text-slate-700 mb-6 leading-relaxed">
          If you encounter any edge cases, bugs, or normalization discrepancies
          in our tools, we encourage rigorous feedback so our technical
          resources remain continuously updated and accurate.
        </p>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 my-8">
          <h3 className="font-bold text-blue-900 mb-2 text-lg">My Mission</h3>
          <p className="text-slate-700 leading-relaxed">
            I leverage my academic background and 25 years of industry
            experience to provide precision developer utilities for Arabic text
            processing. From optimizing Core Web Vitals to solving intricate RTL
            layout challenges, my goal is to engineer high-performance digital
            tools that empower developers worldwide.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200">
          <p className="text-slate-700 mb-2">
            Explore my professional software consulting and custom web design
            services:
          </p>
          <Link
            href="https://freelancewebdesignusa.com/"
            className="text-blue-600 font-bold hover:underline inline-flex items-center gap-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Freelance Web Design USA LLC
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
