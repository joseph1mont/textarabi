// file path: app/tools/text-to-speech/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import SpeechPlayer from "@/components/SpeechPlayer";
import FileToolUploader from "@/components/FileToolUploader";
import BuyMeACoffeeButton from "@/components/BuyMeACoffeeButton";

export const metadata: Metadata = {
  title: "Free Text to Speech Online (Arabic, English & French) | TextArabi",
  description:
    "Listen to Arabic, English, French, and other languages directly in your browser with our free client-side Text-to-Speech tool. Adjust voice, speed, and pitch with zero server uploads.",
  alternates: {
    canonical: "https://textarabi.com/tools/text-to-speech/",
  },
};

export default function TextToSpeechPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does browser-native Text-to-Speech work on TextArabi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "TextArabi uses the browser's native Web Speech API (speechSynthesis) inside a client-side component. Your text is spoken locally using voices available on your operating system or browser without sending your input to external servers.",
        },
      },
      {
        "@type": "Question",
        name: "Can this tool speak Arabic, English, French, and other languages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The voice selector exposes speechSynthesis voices installed or supported on your device, including Arabic (ar-*), English (en-*), French (fr-*), and additional languages, with adjustable speaking rate and pitch.",
        },
      },
      {
        "@type": "Question",
        name: "Why are some Arabic, English, or French voices missing or different across devices?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Browser speechSynthesis relies on the voices provided by your operating system (Windows, macOS, iOS, Android) and browser engine. Available voices vary by device and language pack settings.",
        },
      },
      {
        "@type": "Question",
        name: "How can I improve pronunciation when reading Arabic text aloud?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Unvoweled Arabic text can force speech engines to guess vowel sounds. Adding accurate Tashkeel diacritics or normalizing text beforehand helps engines pronounce homographs and technical terms more reliably.",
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

      <div className="max-w-5xl mx-auto px-4 mb-8 text-center sm:text-left">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 font-cairo mb-3">
          Text to Speech Online (Arabic, English &amp; French)
        </h1>
        <p className="text-slate-600 font-tajawal text-base max-w-3xl">
          Convert written text into spoken audio right in your browser for
          Arabic, English, French, and other supported languages with speed and
          pitch controls and zero server uploads.
        </p>
      </div>

      {/* Primary Interactive Tool Component */}
      <SpeechPlayer lang="en" />

      {/* High-CTR Publishing & Text Workflow Callout */}
      <div className="max-w-5xl mx-auto px-4 mt-4">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 font-tajawal shadow-2xs">
          <span>
            <strong className="text-slate-900 font-cairo">
              Cleaning up copied text or fixing encoding before listening?
            </strong>{" "}
            Normalize strings, strip diacritics, or repair broken text first.
          </span>
          <Link
            href="/tools/arabic-text-normalizer/"
            className="shrink-0 text-blue-600 font-bold hover:text-blue-800 underline"
          >
            Open Arabic Text Normalizer &rarr;
          </Link>
        </div>
      </div>

      {/* Batch File Uploader Section */}
      <section className="max-w-5xl mx-auto px-4 my-8">
        <FileToolUploader
          title="Load Text Files for Drafting & Review (.txt, .srt, .csv)"
          acceptedExtensions=".txt,.srt,.csv"
        />
      </section>

      <BuyMeACoffeeButton />

      {/* 1000+ Words Technical SEO & AEO Guide */}
      <section className="max-w-5xl mx-auto px-4 mt-12 py-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold mb-4 font-cairo text-slate-900">
          Browser-Native Text to Speech: Multilingual Pronunciation, RTL/LTR
          Workflows &amp; Best Practices
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 font-tajawal space-y-6 text-base leading-relaxed">
          <p>
            Reading drafts aloud is one of the fastest ways for writers,
            translators, educators, and software engineers to catch awkward
            phrasing, missing words, and rhythm problems that slip past silent
            skimming. When working across multiple languages—such as Arabic,
            English, and French—switching between separate desktop apps or paid
            cloud audio generators slows down everyday editing and review.
          </p>
          <p>
            At <strong>Freelance Web Design USA LLC</strong>, we build fast,
            privacy-conscious web utilities for <strong>TextArabi</strong> that
            run directly in the client browser without backend round-trips. By
            using the Web Speech API (<code>window.speechSynthesis</code>), this
            page lets you test pronunciation, review bilingual scripts, and
            listen to text locally on your device with zero server-side storage
            or per-minute API fees.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            1. How Browser-Native Speech Synthesis Works Across Languages
          </h3>
          <p>
            Unlike cloud-based synthesis services that stream audio files from a
            remote API, browser-native speech synthesis taps into{" "}
            <code>SpeechSynthesisUtterance</code> and{" "}
            <code>speechSynthesis.getVoices()</code> inside the user&apos;s
            browser. Each utterance can specify a target language tag (such as{" "}
            <code>ar-SA</code> or <code>ar-EG</code> for Arabic,{" "}
            <code>en-US</code> or <code>en-GB</code> for English, and{" "}
            <code>fr-FR</code> or <code>fr-CA</code> for French) along with a
            selected voice, speech rate, and pitch.
          </p>
          <p>
            Because voices are exposed dynamically by the operating system and
            browser engine, the exact list of voices you see depends on your
            device. A macOS or iOS device, a Windows PC with language packs
            installed, and an Android or ChromeOS device may each expose a
            different set of local or network-backed voices. Selecting a
            matching language voice from the dropdown ensures proper phoneme
            rules rather than forcing an English voice to read Arabic or French
            words.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            2. Practical Workflows for Arabic, English &amp; French Content
          </h3>
          <p>
            A multilingual text-to-speech workflow fits naturally into several
            day-to-day content and engineering tasks:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Proofreading Bilingual Copy &amp; Localization:</strong>{" "}
              Compare how translated Arabic, English, and French UI strings,
              product descriptions, or articles sound when read at natural speed
              versus slightly slower (<code>0.8x–0.9x</code>) for close editing.
            </li>
            <li>
              <strong>Language Practice &amp; Dictation Prep:</strong> Hear
              vocabulary, sample sentences, or paragraphs spoken aloud in Arabic
              or French while following along on screen with{" "}
              <code>dir=&quot;auto&quot;</code> text direction.
            </li>
            <li>
              <strong>Accessibility &amp; Draft Auditing:</strong> Give your
              eyes a break when reviewing long documentation, blog drafts, or
              structured notes before publishing.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            3. Handling Long Passages, Mixed Scripts &amp; Diacritics
          </h3>
          <p>
            Real-world text rarely arrives as a single short sentence. Long
            paragraphs can sometimes stall or cut off in certain browser speech
            engines if passed as one giant string, which is why our player
            splits input into manageable sentence and length chunks while
            keeping
            <code>Stop</code> and <code>Clear</code> controls responsive.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Watch Out for Unvoweled Arabic Ambiguity:</strong> Many
              Arabic words share identical consonant spellings but differ in
              meaning and pronunciation depending on Tashkeel diacritics.
              Pre-processing text with our{" "}
              <Link
                href="/tools/arabic-text-normalizer/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                Arabic text normalizer and cleaner
              </Link>{" "}
              helps remove stray formatting artifacts before you read text
              aloud.
            </li>
            <li>
              <strong>Match the Voice to the Active Language:</strong> When
              switching from an Arabic passage to French or English text, choose
              a matching <code>en-*</code> or <code>fr-*</code> voice in the
              selector so stress, vowels, and liaison rules match the target
              language.
            </li>
            <li>
              <strong>Pair with Other TextArabi Utilities:</strong> If you are
              preparing clean typographic layouts or formatted copy alongside
              audio review, you can also explore our{" "}
              <Link
                href="/tools/arabic-keshida-generator/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                Arabic Keshida generator
              </Link>
              ,{" "}
              <Link
                href="/tools/typing-test/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                bilingual typing speed test
              </Link>
              , or{" "}
              <Link
                href="/tools/rich-text-to-markdown/"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                rich text to Markdown converter
              </Link>
              .
            </li>
          </ol>

          <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
            Frequently Asked Questions (FAQ)
          </h3>
          <div className="space-y-4 my-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: How does browser-native Text-to-Speech work on TextArabi?
              </h4>
              <p className="text-slate-600 text-sm">
                A: TextArabi uses the browser&apos;s native Web Speech API (
                <code>speechSynthesis</code>) inside a client-side component.
                Your text is spoken locally using voices available on your
                operating system or browser without sending your input to
                external servers.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: Can this tool speak Arabic, English, French, and other
                languages?
              </h4>
              <p className="text-slate-600 text-sm">
                A: Yes. The voice selector exposes <code>speechSynthesis</code>{" "}
                voices installed or supported on your device, including Arabic (
                <code>ar-*</code>), English (<code>en-*</code>), French (
                <code>fr-*</code>), and additional languages, with adjustable
                speaking rate and pitch.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: Why are some Arabic, English, or French voices missing or
                different across devices?
              </h4>
              <p className="text-slate-600 text-sm">
                A: Browser <code>speechSynthesis</code> relies on the voices
                provided by your operating system (Windows, macOS, iOS, Android)
                and browser engine. Available voices vary by device and language
                pack settings.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 mb-1">
                Q: How can I improve pronunciation when reading Arabic text
                aloud?
              </h4>
              <p className="text-slate-600 text-sm">
                A: Unvoweled Arabic text can force speech engines to guess vowel
                sounds. Adding accurate Tashkeel diacritics or normalizing text
                beforehand helps engines pronounce homographs and technical
                terms more reliably.
              </p>
            </div>
          </div>

          <p className="mt-8 text-sm text-slate-500">
            For web standards documentation on browser speech synthesis, see the{" "}
            <a
              href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              MDN Web Speech API Reference
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
