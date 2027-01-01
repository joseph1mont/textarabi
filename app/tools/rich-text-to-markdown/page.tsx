import type { Metadata } from "next";
import Link from "next/link";
import MarkdownConverterWorkspace from "@/components/MarkdownConverterWorkspace";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "Rich Text & HTML to Markdown Converter Online | TextArabi",
  description:
    "Convert formatted Rich Text, Google Docs, Word pastes, and raw HTML into clean GitHub-Flavored Markdown instantly in your browser. Upload files or download .md output.",
  alternates: getPageAlternates("/tools/rich-text-to-markdown/", "en"),
};

export default function RichTextToMarkdownPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does pasting Rich Text from Google Docs or Microsoft Word work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "When you copy text from Google Docs, Word, or a webpage, your clipboard stores both plain text and hidden HTML formatting. Our Rich Text editor reads that underlying clipboard HTML and maps headings, bold text, lists, links, and tables directly into clean Markdown syntax.",
        },
      },
      {
        "@type": "Question",
        name: "Is my uploaded document or pasted text sent to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Every conversion runs locally inside your web browser using client-side DOM parsing. Your drafts, client notes, and private documents never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Does this converter support GitHub-Flavored Markdown (GFM) tables?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Standard HTML tables and spreadsheet pastes are automatically converted into pipe-delimited Markdown tables complete with header separator rows.",
        },
      },
      {
        "@type": "Question",
        name: "Can I switch between visual Rich Text mode and raw HTML source mode?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use the mode toggle at the top of the input pane to paste visually formatted content into a WYSIWYG canvas or paste raw HTML tags directly into a code textarea.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-10 pb-16" dir="ltr">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header */}
      <header className="max-w-6xl mx-auto px-4 mb-8 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
          <span>100% Client-Side</span>
          <span>•</span>
          <span>GFM Tables &amp; Code Blocks</span>
        </div>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-cairo mb-3">
          Rich Text &amp; HTML to Markdown Converter
        </h1>
        <p className="text-slate-600 font-tajawal text-base max-w-3xl">
          Paste formatted text directly from Google Docs, Microsoft Word,
          Notion, or any webpage—or upload an HTML/text file—to generate clean,
          lightweight Markdown ready for GitHub, Obsidian, or static site
          generators.
        </p>
      </header>

      {/* Interactive Dual-Pane Tool Workspace */}
      <section
        aria-label="Markdown Conversion Workspace"
        className="max-w-6xl mx-auto px-4"
      >
        <MarkdownConverterWorkspace />
      </section>

      {/* Non-Intrusive Creator Support Banner ("Buy Me a Coffee") */}
      <section className="max-w-6xl mx-auto px-4 mt-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-base font-bold text-slate-900 font-cairo">
              Saved a few minutes of manual formatting?
            </h2>
            <p className="text-sm text-slate-600 font-tajawal mt-0.5">
              TextArabi tools stay free, fast, and free of paywalls. If this
              converter helped you ship a doc or README today, feel free to fuel
              the next late-night coding session.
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
            <span>Buy Me a Coffee</span>
          </a>
        </div>
      </section>

      {/* Long-Form Human-Written Guide (>1,150 Words, Mediavine-Optimized Structure) */}
      <article className="max-w-4xl mx-auto px-4 mt-14 pt-10 border-t border-slate-200">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 font-cairo text-slate-900 leading-snug">
          Why Moving From Rich Text to Markdown Changes How You Write and
          Publish
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 font-tajawal space-y-5 text-base leading-relaxed">
          <p>
            Anyone who has ever copied a carefully drafted article out of Google
            Docs or Microsoft Word and pasted it into a content management
            system knows the frustration that follows. Behind those
            clean-looking bold headings and bullet points hides a tangle of
            inline CSS styles, empty span tags, non-breaking spaces, and
            proprietary XML attributes. By the time the page renders, line
            heights look uneven, font sizes clash with your site theme, and
            editing a single sentence in source view feels like untangling
            headphone wires in the dark.
          </p>

          <p>
            That exact headache is why writers, technical editors, and software
            developers lean so heavily on Markdown. Created by John Gruber in
            2004 with the goal of making plain-text formatting readable even
            before it is rendered into HTML, Markdown strips away visual noise
            and leaves behind pure structure. A hash symbol marks a heading.
            Double asterisks signal emphasis. A simple pipe character builds a
            table. Once your draft lives in Markdown, you can drop it into
            GitHub, Obsidian, Notion, Ghost, Hugo, or Next.js without worrying
            that hidden styling rules will hijack your layout.
          </p>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            How Clipboard Formatting Actually Works Behind the Scenes
          </h3>

          <p>
            When you highlight a paragraph in a browser or word processor and
            press Ctrl+C (or Cmd+C on a Mac), your operating system does not
            just copy a single string of letters. Instead, the clipboard stores
            multiple representations of that selection at the same time—usually
            a <code>text/plain</code> version alongside a <code>text/html</code>{" "}
            payload. If you paste into Windows Notepad, the app grabs the plain
            text and throws away all your links, italics, and headings. If you
            paste into a standard code textarea, the exact same thing happens.
          </p>

          <p>
            Our Rich Text input pane intercepts that richer{" "}
            <code>text/html</code> clipboard layer before it gets flattened. As
            soon as you paste, the browser parses the incoming DOM nodes,
            identifies semantic elements like <code>&lt;h2&gt;</code>,{" "}
            <code>&lt;strong&gt;</code>, <code>&lt;blockquote&gt;</code>, and{" "}
            <code>&lt;ul&gt;</code>, and translates them into clean Markdown
            equivalents in real time. At the same time, it discards noisy
            presentational junk—such as <code>mso-spacerun</code> classes from
            Word or inline Google Docs font-weight wrappers—so your output stays
            readable and version-control friendly.
          </p>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            Practical Workflows Where a Browser Converter Saves Hours
          </h3>

          <p>
            Even if you already write most of your notes in Markdown, real-world
            collaboration rarely happens in a single format. Clients send
            revisions in Word attachments, marketing teams draft landing page
            copy in Google Docs, and legacy knowledge bases export articles as
            raw HTML files. Having a fast bridge between those environments
            keeps your publishing pipeline moving without manual reformatting:
          </p>

          <ul className="list-disc pl-6 space-y-2.5">
            <li>
              <strong>Migrating Legacy Blog Posts and Documentation:</strong> If
              you are moving an older site onto a static generator like Astro,
              Next.js, or Jekyll, exporting database entries often leaves you
              with raw HTML strings. Switching our tool to HTML Source mode or
              uploading your <code>.html</code> files lets you convert whole
              articles into clean <code>.md</code> files ready for your{" "}
              <code>/content</code> directory.
            </li>
            <li>
              <strong>
                Turning Meeting Notes Into GitHub Issues or Wikis:
              </strong>{" "}
              Product managers frequently take notes in Google Docs or Notion
              during sprint calls, complete with nested action items and
              reference links. Pasting those notes into the Rich Text box gives
              you properly indented Markdown checklists and links you can drop
              straight into a GitHub issue or pull request description.
            </li>
            <li>
              <strong>Building a Personal Knowledge Base in Obsidian:</strong>{" "}
              Researching a topic across dozens of web articles usually means
              saving snippets with links and blockquotes intact. Instead of
              retyping citations by hand, copy the highlighted passage from your
              browser, convert it here, and download a clean Markdown note for
              your local vault.
            </li>
            <li>
              <strong>
                Preparing Bilingual and Right-to-Left (RTL) Content:
              </strong>{" "}
              Formatting Arabic or mixed-direction documents inside heavy word
              processors often introduces invisible directional control marks
              and broken spans. Converting to plain Markdown keeps your text
              portable, and you can pair this workflow with our{" "}
              <Link
                href="/tools/arabic-keshida-generator/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                Arabic Keshida Generator
              </Link>{" "}
              or{" "}
              <Link
                href="/tools/arabic-text-normalizer/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                Arabic Text Normalizer
              </Link>{" "}
              when polishing final typography.
            </li>
            <li>
              <strong>Converting Plain Text Notes and Delimited Tables:</strong>{" "}
              If you are starting from unformatted scratchpad notes, CSV or
              tab-separated rows, or mixed English and Arabic drafts, follow our{" "}
              <Link
                href="/blog/convert-plain-rich-text-to-markdown-online/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                guide to converting plain and rich text to Markdown online
              </Link>{" "}
              for step-by-step table formatting and RTL cleanup tips.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            Common Edge Cases When Converting HTML and Word Documents
          </h3>

          <p>
            Not every document translates one-to-one without a quick sanity
            check, especially when source files come from desktop office suites.
            Understanding a few quirks of Markdown syntax will help you spot and
            fix formatting hiccups in seconds:
          </p>

          <ol className="list-decimal pl-6 space-y-2.5">
            <li>
              <strong>Deeply Nested Lists and Mixed Indentation:</strong>{" "}
              Standard Markdown relies on consistent two-space or four-space
              indentation to recognize sub-bullets. Word documents sometimes use
              custom margin offsets rather than true nested list tags, which can
              flatten sub-items onto a single level. A quick pass with the Tab
              key in the Markdown output pane restores the hierarchy.
            </li>
            <li>
              <strong>Complex Merged Table Cells:</strong> GitHub-Flavored
              Markdown tables are intentionally simple—every row needs the same
              number of pipe-separated columns. If an HTML table relies on{" "}
              <code>colspan</code> or <code>rowspan</code> attributes, those
              merged cells will split into standard columns during conversion.
            </li>
            <li>
              <strong>Inline Code vs. Fenced Code Blocks:</strong> Single-line
              monospace snippets wrapped in <code>&lt;code&gt;</code> tags
              convert cleanly into single backticks (<code>`like this`</code>),
              while multi-line <code>&lt;pre&gt;</code> blocks convert into
              triple-backtick fences. If you are documenting a specific language
              like TypeScript or Python, adding the language identifier right
              after the opening triple backticks enables syntax highlighting on
              GitHub and most static blogs.
            </li>
            <li>
              <strong>Escaping Literal Markdown Characters:</strong> If your
              original paragraph contains literal asterisks, underscores, or
              square brackets—such as mathematical expressions or file naming
              patterns—the converter escapes them with a backslash so Markdown
              parsers do not accidentally turn them into italics or broken
              links.
            </li>
          </ol>

          <h3 className="text-xl font-bold text-slate-900 pt-4 font-cairo">
            Privacy First: Why Client-Side Processing Matters
          </h3>

          <p>
            Many online document converters upload your files to a remote cloud
            server, run a conversion script on their backend, and send the
            result back to your browser. That round-trip adds latency, and more
            importantly, it means unpublished articles, internal company SOPs,
            or client contracts pass through third-party infrastructure.
          </p>

          <p>
            We built the TextArabi Markdown Converter to run completely inside
            your browser tab. Whether you paste three paragraphs from a web
            article or upload a local HTML export from your hard drive, the
            parsing happens in local memory using JavaScript. Nothing is logged,
            stored, or transmitted over the network—and once the page has
            loaded, the converter even works if your internet connection drops.
          </p>

          <h3 className="text-xl font-bold text-slate-900 pt-6 mb-2 font-cairo">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4 my-6 not-prose">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                How does pasting Rich Text from Google Docs or Microsoft Word
                work?
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                When you copy text from Google Docs, Word, or a webpage, your
                clipboard stores both plain text and hidden HTML formatting. Our
                Rich Text editor reads that underlying clipboard HTML and maps
                headings, bold text, lists, links, and tables directly into
                clean Markdown syntax.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                Is my uploaded document or pasted text sent to a server?
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                No. Every conversion runs locally inside your web browser using
                client-side DOM parsing. Your drafts, client notes, and private
                documents never leave your device.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                Does this converter support GitHub-Flavored Markdown (GFM)
                tables?
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                Yes. Standard HTML tables and spreadsheet pastes are
                automatically converted into pipe-delimited Markdown tables
                complete with header separator rows.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1 font-cairo">
                Can I switch between visual Rich Text mode and raw HTML source
                mode?
              </h4>
              <p className="text-slate-600 text-sm font-tajawal leading-relaxed">
                Yes. Use the mode toggle at the top of the input pane to paste
                visually formatted content into a WYSIWYG canvas or paste raw
                HTML tags directly into a code textarea.
              </p>
            </div>
          </div>

          <p className="pt-4 text-sm text-slate-600">
            Want step-by-step examples for plain text, spreadsheet tables, and
            bilingual RTL workflows? Read our{" "}
            <Link
              href="/blog/convert-plain-rich-text-to-markdown-online/"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              Complete Guide to Converting Plain and Rich Text to Markdown
            </Link>
            .
          </p>

          <p className="pt-2 text-sm text-slate-500">
            Looking for the official syntax reference? Review the{" "}
            <a
              href="https://spec.commonmark.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              CommonMark Specification
            </a>{" "}
            or{" "}
            <a
              href="https://github.github.com/gfm/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              GitHub Flavored Markdown (GFM) Spec
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
