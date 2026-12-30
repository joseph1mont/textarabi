"use client";

import React, { useState, useCallback } from "react";

type CodeLanguage = "auto" | "html" | "js" | "css" | "json";

interface CodeUnminifierWorkspaceProps {
  lang?: "en" | "ar";
}

function detectLanguage(code: string): Exclude<CodeLanguage, "auto"> {
  const trimmed = code.trim();
  if (!trimmed) return "html";

  if (
    (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
    (trimmed.startsWith("[") && trimmed.endsWith("]"))
  ) {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch {
      // Fall through for JS objects/blocks
    }
  }

  if (
    /^<!doctype\s+html/i.test(trimmed) ||
    /^<[a-zA-Z!/?]/.test(trimmed) ||
    /<\/[a-zA-Z]+>/.test(trimmed)
  ) {
    return "html";
  }

  if (
    /^[.#@a-zA-Z0-9\s,>*+:[\]="'()-]+\{[^}]*:[^}]*\}/.test(trimmed) &&
    !/\b(function|const|let|var|return|import|export)\b/.test(trimmed)
  ) {
    return "css";
  }

  return "js";
}

export default function CodeUnminifierWorkspace({
  lang = "en",
}: CodeUnminifierWorkspaceProps) {
  const isAr = lang === "ar";

  const [inputCode, setInputCode] = useState("");
  const [outputCode, setOutputCode] = useState("");
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>("auto");
  const [detectedLang, setDetectedLang] =
    useState<Exclude<CodeLanguage, "auto">>("html");
  const [indentSize, setIndentSize] = useState<2 | 4>(2);
  const [isFormatting, setIsFormatting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const runBeautify = useCallback(
    async (rawCode: string, mode: CodeLanguage, spaces: 2 | 4) => {
      setErrorMsg(null);
      if (!rawCode.trim()) {
        setOutputCode("");
        return;
      }

      setIsFormatting(true);
      try {
        const targetLang = mode === "auto" ? detectLanguage(rawCode) : mode;
        setDetectedLang(targetLang);

        if (targetLang === "json") {
          const parsed = JSON.parse(rawCode);
          setOutputCode(JSON.stringify(parsed, null, spaces));
          return;
        }

        // Dynamic import keeps initial page load fast for Core Web Vitals
        const beautify = await import("js-beautify");

        if (targetLang === "html") {
          const formatted = beautify.html(rawCode, {
            indent_size: spaces,
            indent_char: " ",
            max_preserve_newlines: 1,
            preserve_newlines: true,
            indent_inner_html: true,
            indent_scripts: "normal",
            wrap_line_length: 0,
            unformatted: [],
          });
          setOutputCode(formatted);
        } else if (targetLang === "css") {
          const formatted = beautify.css(rawCode, {
            indent_size: spaces,
            indent_char: " ",
            newline_between_rules: true,
          });
          setOutputCode(formatted);
        } else {
          const formatted = beautify.js(rawCode, {
            indent_size: spaces,
            indent_char: " ",
            preserve_newlines: true,
            max_preserve_newlines: 2,
            space_in_empty_paren: false,
            unescape_strings: false,
          });
          setOutputCode(formatted);
        }
      } catch {
        setErrorMsg(
          isAr
            ? "تعذر تنسيق الكود. تأكد من صحة صيغة JSON أو الكود المدخل."
            : "Could not parse input. Please check for syntax errors (especially in strict JSON).",
        );
      } finally {
        setIsFormatting(false);
      }
    },
    [isAr],
  );

  const handlePasteAndFormat = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputCode(text);
        await runBeautify(text, selectedLang, indentSize);
      }
    } catch {
      setErrorMsg(
        isAr
          ? "يرجى السماح بالوصول إلى الحافظة أو لصق الكود يدوياً باستخدام Ctrl+V."
          : "Clipboard access blocked by browser. Paste manually with Ctrl+V / Cmd+V.",
      );
    }
  };

  const handleCopy = async () => {
    if (!outputCode) return;
    await navigator.clipboard.writeText(outputCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!outputCode) return;
    const extMap: Record<Exclude<CodeLanguage, "auto">, string> = {
      html: "html",
      js: "js",
      css: "css",
      json: "json",
    };
    const ext = extMap[detectedLang] || "txt";
    const blob = new Blob([outputCode], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `unminified-source.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInputCode("");
    setOutputCode("");
    setErrorMsg(null);
  };

  const inputLines = inputCode ? inputCode.split("\n").length : 0;
  const outputLines = outputCode ? outputCode.split("\n").length : 0;

  return (
    <div className="max-w-5xl mx-auto px-4" dir={isAr ? "rtl" : "ltr"}>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-4 sm:p-6">
        {/* Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="code-lang-select"
              className="text-xs font-bold uppercase tracking-wider text-slate-500 font-cairo"
            >
              {isAr ? "نوع الكود:" : "Syntax:"}
            </label>
            <select
              id="code-lang-select"
              value={selectedLang}
              onChange={(e) => {
                const next = e.target.value as CodeLanguage;
                setSelectedLang(next);
                if (inputCode.trim()) runBeautify(inputCode, next, indentSize);
              }}
              className="text-sm rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="auto">
                {isAr
                  ? `تلقائي (${detectedLang.toUpperCase()})`
                  : `Auto-Detect (${detectedLang.toUpperCase()})`}
              </option>
              <option value="html">HTML / View-Source</option>
              <option value="js">JavaScript / JSX</option>
              <option value="css">CSS</option>
              <option value="json">JSON / Schema</option>
            </select>

            <select
              aria-label={isAr ? "حجم المسافة البادئة" : "Indentation size"}
              value={indentSize}
              onChange={(e) => {
                const spaces = Number(e.target.value) as 2 | 4;
                setIndentSize(spaces);
                if (inputCode.trim())
                  runBeautify(inputCode, selectedLang, spaces);
              }}
              className="text-sm rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={2}>{isAr ? "مسافتين (2)" : "2 Spaces"}</option>
              <option value={4}>{isAr ? "4 مسافات" : "4 Spaces"}</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePasteAndFormat}
              className="px-3.5 py-1.5 text-sm font-bold font-cairo rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition cursor-pointer"
            >
              {isAr ? "لصق وتنسيق سريع" : "Paste & Format"}
            </button>

            <button
              type="button"
              onClick={() => runBeautify(inputCode, selectedLang, indentSize)}
              disabled={isFormatting || !inputCode.trim()}
              className="px-4 py-1.5 text-sm font-bold font-cairo rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white transition cursor-pointer"
            >
              {isFormatting
                ? isAr
                  ? "جاري التنسيق..."
                  : "Formatting..."
                : isAr
                  ? "فك الضغط وتنسيق"
                  : "Unminify Code"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-1.5 text-sm font-medium rounded-lg text-slate-500 hover:text-slate-800 transition cursor-pointer"
            >
              {isAr ? "مسح" : "Clear"}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-tajawal">
            {errorMsg}
          </div>
        )}

        {/* Dual Code Panes (Always LTR for code structure) */}
        <div dir="ltr" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Minified Input */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-1.5 text-xs text-slate-500 font-tajawal">
              <span className="font-bold text-slate-700 font-cairo">
                {isAr
                  ? "الكود المضغوط (Minified Input)"
                  : "Minified Code / View-Source Input"}
              </span>
              <span>
                {inputLines.toLocaleString()} {isAr ? "سطر" : "lines"} ·{" "}
                {inputCode.length.toLocaleString()} {isAr ? "حرف" : "chars"}
              </span>
            </div>
            <textarea
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder={
                isAr
                  ? "الصق كود HTML أو مصدر الصفحة (view-source) أو JS أو CSS هنا..."
                  : "Paste single-line view-source HTML, minified webpack JS, CSS, or JSON here..."
              }
              spellCheck={false}
              className="w-full h-96 p-3.5 font-mono text-xs sm:text-sm rounded-xl border border-slate-300 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
          </div>

          {/* Unminified Output */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-1.5 text-xs text-slate-500 font-tajawal">
              <span className="font-bold text-slate-700 font-cairo">
                {isAr
                  ? "الكود المنسق (Readable Output)"
                  : "Unminified Readable Output"}
              </span>
              <div className="flex items-center gap-3">
                <span>
                  {outputLines.toLocaleString()} {isAr ? "سطر" : "lines"}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!outputCode}
                  className="font-bold text-blue-600 hover:text-blue-800 disabled:opacity-40 cursor-pointer"
                >
                  {copied
                    ? isAr
                      ? "تم النسخ ✓"
                      : "Copied ✓"
                    : isAr
                      ? "نسخ الكود"
                      : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!outputCode}
                  className="font-bold text-slate-700 hover:text-slate-900 underline disabled:opacity-40 cursor-pointer"
                >
                  {isAr ? "تحميل" : "Download"}
                </button>
              </div>
            </div>
            <textarea
              value={outputCode}
              readOnly
              placeholder={
                isAr
                  ? "سيظهر الكود المنسق والمقروء هنا..."
                  : "Indented, human-readable code will appear here..."
              }
              spellCheck={false}
              className="w-full h-96 p-3.5 font-mono text-xs sm:text-sm rounded-xl border border-slate-300 bg-slate-900 text-emerald-300 focus:outline-none resize-y"
            />
          </div>
        </div>

        {/* Client-Side Privacy Footer */}
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 font-tajawal"
        >
          <span>
            {isAr
              ? "🔒 معالجة محلية 100% داخل متصفحك — لا يتم رفع أي كود أو بيانات إلى خوادم خارجية."
              : "🔒 100% Client-Side Sandbox — Your source code is parsed locally in browser memory and never uploaded."}
          </span>
          <span className="font-semibold text-slate-600">
            {isAr
              ? "يدعم HTML / JS / CSS / JSON"
              : "Supports HTML · JS · CSS · JSON"}
          </span>
        </div>
      </div>
    </div>
  );
}
