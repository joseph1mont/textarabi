"use client";

import React, { useState, useRef, useCallback } from "react";

type InputMode = "rich" | "html";

interface MarkdownConverterWorkspaceProps {
  lang?: "en" | "ar";
}

/**
 * Lightweight, zero-dependency DOM-to-Markdown serializer supporting:
 * Headings (H1-H6), Bold, Italic, Strikethrough, Inline Code, Fenced Code Blocks,
 * Blockquotes, Ordered/Unordered Lists, Links, Images, Horizontal Rules, and GFM Tables.
 */
function htmlToMarkdown(htmlString: string): string {
  if (!htmlString.trim()) return "";

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  // Strip noisy tags from Word / Google Docs / Web pastes
  doc
    .querySelectorAll("style, script, meta, link, xml")
    .forEach((el) => el.remove());

  function serializeChildren(node: Node, listDepth = 0): string {
    let result = "";
    node.childNodes.forEach((child) => {
      result += serializeNode(child, listDepth);
    });
    return result;
  }

  function serializeTable(table: Element): string {
    const rows = Array.from(table.querySelectorAll("tr"));
    if (rows.length === 0) return "";

    const matrix = rows.map((row) =>
      Array.from(row.querySelectorAll("th, td")).map((cell) =>
        serializeChildren(cell)
          .replace(/\n+/g, " ")
          .replace(/\|/g, "\\|")
          .trim(),
      ),
    );

    const colCount = Math.max(...matrix.map((r) => r.length));
    if (colCount === 0) return "";

    const normalizeRow = (r: string[]) =>
      `| ${Array.from({ length: colCount }, (_, i) => r[i] || "").join(" | ")} |`;

    const header = normalizeRow(matrix[0]);
    const separator = `| ${Array.from({ length: colCount }, () => "---").join(" | ")} |`;
    const body = matrix.slice(1).map(normalizeRow).join("\n");

    return `\n\n${header}\n${separator}${body ? `\n${body}` : ""}\n\n`;
  }

  function serializeNode(node: Node, listDepth = 0): string {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || "").replace(/\u00a0/g, " ");
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const el = node as Element;
    const tag = el.tagName.toLowerCase();

    if (tag === "span") {
      const style = (el.getAttribute("style") || "").toLowerCase();
      let content = serializeChildren(el, listDepth);
      if (!content.trim()) return content;
      if (
        style.includes("font-weight:700") ||
        style.includes("font-weight: 700") ||
        style.includes("font-weight:bold")
      ) {
        content = `**${content.trim()}**`;
      }
      if (
        style.includes("font-style:italic") ||
        style.includes("font-style: italic")
      ) {
        content = `*${content.trim()}*`;
      }
      if (style.includes("text-decoration:line-through")) {
        content = `~~${content.trim()}~~`;
      }
      return content;
    }

    switch (tag) {
      case "h1":
        return `\n\n# ${serializeChildren(el).trim()}\n\n`;
      case "h2":
        return `\n\n## ${serializeChildren(el).trim()}\n\n`;
      case "h3":
        return `\n\n### ${serializeChildren(el).trim()}\n\n`;
      case "h4":
        return `\n\n#### ${serializeChildren(el).trim()}\n\n`;
      case "h5":
        return `\n\n##### ${serializeChildren(el).trim()}\n\n`;
      case "h6":
        return `\n\n###### ${serializeChildren(el).trim()}\n\n`;

      case "p":
      case "div": {
        const inner = serializeChildren(el, listDepth).trim();
        return inner ? `\n\n${inner}\n\n` : "";
      }

      case "br":
        return "  \n";

      case "hr":
        return "\n\n---\n\n";

      case "strong":
      case "b": {
        const inner = serializeChildren(el, listDepth).trim();
        return inner ? `**${inner}**` : "";
      }

      case "em":
      case "i": {
        const inner = serializeChildren(el, listDepth).trim();
        return inner ? `*${inner}*` : "";
      }

      case "del":
      case "s":
      case "strike": {
        const inner = serializeChildren(el, listDepth).trim();
        return inner ? `~~${inner}~~` : "";
      }

      case "code": {
        if (el.parentElement?.tagName.toLowerCase() === "pre") {
          return el.textContent || "";
        }
        const code = (el.textContent || "").trim();
        return code ? `\`${code}\`` : "";
      }

      case "pre": {
        const codeEl = el.querySelector("code");
        const langMatch = codeEl?.className.match(/language-([\w-]+)/);
        const lang = langMatch ? langMatch[1] : "";
        const rawCode = (codeEl ? codeEl.textContent : el.textContent) || "";
        return `\n\n\`\`\`${lang}\n${rawCode.replace(/\n$/, "")}\n\`\`\`\n\n`;
      }

      case "blockquote": {
        const quote = serializeChildren(el, listDepth)
          .trim()
          .split("\n")
          .map((line) => `> ${line}`)
          .join("\n");
        return `\n\n${quote}\n\n`;
      }

      case "a": {
        const href = el.getAttribute("href") || "";
        const label = serializeChildren(el, listDepth).trim() || href;
        return href ? `[${label}](${href})` : label;
      }

      case "img": {
        const src = el.getAttribute("src") || "";
        const alt = el.getAttribute("alt") || "image";
        return src ? `![${alt}](${src})` : "";
      }

      case "ul": {
        const items = Array.from(el.children)
          .filter((c) => c.tagName.toLowerCase() === "li")
          .map((li) => {
            const indent = "  ".repeat(listDepth);
            const text = serializeChildren(li, listDepth + 1).trim();
            return `${indent}- ${text}`;
          })
          .join("\n");
        return listDepth === 0 ? `\n\n${items}\n\n` : `\n${items}`;
      }

      case "ol": {
        const items = Array.from(el.children)
          .filter((c) => c.tagName.toLowerCase() === "li")
          .map((li, idx) => {
            const indent = "  ".repeat(listDepth);
            const text = serializeChildren(li, listDepth + 1).trim();
            return `${indent}${idx + 1}. ${text}`;
          })
          .join("\n");
        return listDepth === 0 ? `\n\n${items}\n\n` : `\n${items}`;
      }

      case "table":
        return serializeTable(el);

      default:
        return serializeChildren(el, listDepth);
    }
  }

  return serializeChildren(doc.body)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export default function MarkdownConverterWorkspace({
  lang = "en",
}: MarkdownConverterWorkspaceProps) {
  const isArabic = lang === "ar";
  const [inputMode, setInputMode] = useState<InputMode>("rich");
  const [rawHtml, setRawHtml] = useState<string>("");
  const [markdownOutput, setMarkdownOutput] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>(
    isArabic ? "document-converted" : "converted-document",
  );

  const richEditorRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const syncFromRichEditor = useCallback(() => {
    if (!richEditorRef.current) return;
    const html = richEditorRef.current.innerHTML;
    setRawHtml(html);
    setMarkdownOutput(htmlToMarkdown(html));
  }, []);

  const handleRawHtmlChange = (value: string) => {
    setRawHtml(value);
    setMarkdownOutput(htmlToMarkdown(value));
  };

  const handleModeSwitch = (nextMode: InputMode) => {
    setInputMode(nextMode);
    if (nextMode === "rich") {
      requestAnimationFrame(() => {
        if (richEditorRef.current) {
          richEditorRef.current.innerHTML = rawHtml;
        }
      });
    }
  };

  const applyRichCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    syncFromRichEditor();
    richEditorRef.current?.focus();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const baseName = file.name.replace(/\.[^/.]+$/, "");
    setFileName(
      baseName || (isArabic ? "document-converted" : "converted-document"),
    );

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = String(event.target?.result || "");
      const isHtmlFile = /\.html?$/i.test(file.name);

      if (isHtmlFile) {
        setRawHtml(content);
        setMarkdownOutput(htmlToMarkdown(content));
        if (inputMode === "rich" && richEditorRef.current) {
          richEditorRef.current.innerHTML = content;
        }
      } else {
        const escaped = content
          .split(/\n{2,}/)
          .map((para) => `<p>${para.replace(/\n/g, "<br/>")}</p>`)
          .join("");
        setRawHtml(escaped);
        setMarkdownOutput(htmlToMarkdown(escaped));
        if (inputMode === "rich" && richEditorRef.current) {
          richEditorRef.current.innerHTML = escaped;
        }
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleLoadSample = () => {
    const sampleHtml = isArabic
      ? `
      <h2>دليل استخدام محول النصوص: الإصدار الثاني</h2>
      <p>يمكنك الآن لصق محتوى من <strong>جوجل دكس</strong> أو <strong>مايكروسوفت وورد</strong> وتحويله فوراً إلى ماركدون نظيف.</p>
      <ul>
        <li>تحويل محلي بالكامل داخل المتصفح</li>
        <li>دعم جداول بيانات GFM وأكواد البرمجة</li>
      </ul>
      <table>
        <thead>
          <tr><th>الصيغة</th><th>نوع الإدخال</th><th>الامتداد الناتج</th></tr>
        </thead>
        <tbody>
          <tr><td>نص منسق</td><td>نسخ أو تعديل مباشر</td><td>.md / .txt</td></tr>
          <tr><td>HTML خام</td><td>رفع ملف أو لصق</td><td>.md / .txt</td></tr>
        </tbody>
      </table>
    `.trim()
      : `
      <h2>Release Notes: v2.4 Typography Engine</h2>
      <p>We upgraded the parser to handle <strong>Rich Text</strong> pastes from <em>Google Docs</em> and <em>Microsoft Word</em> without bloated inline CSS.</p>
      <ul>
        <li>Zero server uploads — runs 100% locally in your browser</li>
        <li>Automatic <code>GFM</code> table and code fence formatting</li>
      </ul>
      <table>
        <thead>
          <tr><th>Format</th><th>Input Support</th><th>Output Extension</th></tr>
        </thead>
        <tbody>
          <tr><td>Rich Text</td><td>Paste or Edit</td><td>.md / .txt</td></tr>
          <tr><td>Raw HTML</td><td>Upload or Paste</td><td>.md / .txt</td></tr>
        </tbody>
      </table>
    `.trim();

    setRawHtml(sampleHtml);
    setMarkdownOutput(htmlToMarkdown(sampleHtml));
    if (inputMode === "rich" && richEditorRef.current) {
      richEditorRef.current.innerHTML = sampleHtml;
    }
  };

  const handleClear = () => {
    setRawHtml("");
    setMarkdownOutput("");
    setFileName(isArabic ? "document-converted" : "converted-document");
    if (richEditorRef.current) {
      richEditorRef.current.innerHTML = "";
    }
  };

  const handleCopyMarkdown = async () => {
    if (!markdownOutput) return;
    await navigator.clipboard.writeText(markdownOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (ext: "md" | "txt") => {
    if (!markdownOutput) return;
    const blob = new Blob([markdownOutput], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileName}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const wordCount = markdownOutput.trim()
    ? markdownOutput.trim().split(/\s+/).length
    : 0;
  const charCount = markdownOutput.length;

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ${
        isArabic ? "text-right" : "text-left"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Top Global Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-900 text-white">
        <div className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => handleModeSwitch("rich")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
              inputMode === "rich"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {isArabic ? "نص منسق / جوجل دكس" : "Rich Text / Docs Paste"}
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch("html")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
              inputMode === "html"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {isArabic ? "كود HTML / نص خام" : "Raw HTML / Text"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".html,.htm,.txt,.md"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 border border-slate-700 transition"
          >
            {isArabic ? "رفع ملف (.html, .txt)" : "Upload File (.html, .txt)"}
          </button>
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-blue-300 border border-slate-700 transition"
          >
            {isArabic ? "تجربة نص تجريبي" : "Load Sample"}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-xs font-semibold text-rose-300 border border-slate-700 transition"
          >
            {isArabic ? "مسح الكل" : "Clear"}
          </button>
        </div>
      </div>

      {/* Dual-Pane Split Workspace */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 ${
          isArabic ? "lg:divide-x lg:divide-x-reverse" : "lg:divide-x"
        } divide-slate-200`}
      >
        {/* LEFT PANE: Rich Text or Raw HTML Input */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200 min-h-[46px]">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {inputMode === "rich"
                ? isArabic
                  ? "1. الصق أو أنشئ النص المنسق"
                  : "1. Paste or Format Rich Text"
                : isArabic
                  ? "1. الصق كود HTML أو النص الخام"
                  : "1. Paste Raw HTML or Text"}
            </span>

            {inputMode === "rich" && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => applyRichCommand("formatBlock", "H2")}
                  title="Heading 2"
                  className="px-2 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 rounded"
                >
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => applyRichCommand("bold")}
                  title="Bold"
                  className="px-2 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 rounded"
                >
                  {isArabic ? "عريض" : "B"}
                </button>
                <button
                  type="button"
                  onClick={() => applyRichCommand("italic")}
                  title="Italic"
                  className="px-2 py-1 text-xs italic font-serif text-slate-700 hover:bg-slate-200 rounded"
                >
                  {isArabic ? "مائل" : "I"}
                </button>
                <button
                  type="button"
                  onClick={() => applyRichCommand("insertUnorderedList")}
                  title="Bullet List"
                  className="px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded"
                >
                  {isArabic ? "• قائمة" : "• List"}
                </button>
                <button
                  type="button"
                  onClick={() => applyRichCommand("formatBlock", "BLOCKQUOTE")}
                  title="Quote"
                  className="px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded"
                >
                  &ldquo;{isArabic ? "اقتباس" : "Quote"}&rdquo;
                </button>
              </div>
            )}
          </div>

          {inputMode === "rich" ? (
            <div
              ref={richEditorRef}
              contentEditable
              onInput={syncFromRichEditor}
              data-placeholder={
                isArabic
                  ? "الصق المحتوى المنسق من مستندات جوجل، مايكروسوفت وورد، نوتشن، أو أي صفحة هنا..."
                  : "Paste formatted content from Google Docs, Microsoft Word, Notion, or any webpage here..."
              }
              className="min-h-[380px] max-h-[540px] overflow-y-auto p-5 prose prose-slate prose-sm max-w-none focus:outline-none text-slate-800 empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400 empty:before:pointer-events-none"
            />
          ) : (
            <textarea
              value={rawHtml}
              onChange={(e) => handleRawHtmlChange(e.target.value)}
              placeholder={
                isArabic
                  ? "<h2>الصق أكواد HTML الخام أو النصوص هنا...</h2>"
                  : "<h2>Paste raw HTML tags or plain text here...</h2>"
              }
              spellCheck={false}
              className={`min-h-[380px] max-h-[540px] w-full p-5 font-mono text-sm text-slate-800 bg-white focus:outline-none resize-y ${
                isArabic ? "text-left" : ""
              }`}
              dir="ltr"
            />
          )}
        </div>

        {/* RIGHT PANE: Clean Markdown Output */}
        <div className="flex flex-col bg-slate-50/60">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 min-h-[46px]">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {isArabic
                ? "2. صيغة ماركدون النظيفة (Markdown)"
                : "2. Clean Markdown Output"}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyMarkdown}
                disabled={!markdownOutput}
                className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-semibold transition"
              >
                {copied
                  ? isArabic
                    ? "تم النسخ!"
                    : "Copied!"
                  : isArabic
                    ? "نسخ الماركدون"
                    : "Copy Markdown"}
              </button>
              <button
                type="button"
                onClick={() => handleDownload("md")}
                disabled={!markdownOutput}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 border border-slate-300 text-xs font-semibold transition"
              >
                .md
              </button>
              <button
                type="button"
                onClick={() => handleDownload("txt")}
                disabled={!markdownOutput}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 border border-slate-300 text-xs font-semibold transition"
              >
                .txt
              </button>
            </div>
          </div>

          <textarea
            value={markdownOutput}
            onChange={(e) => setMarkdownOutput(e.target.value)}
            placeholder={
              isArabic
                ? "ستظهر أكواد الماركدون المحولة هنا فوراً..."
                : "Your converted Markdown syntax will appear here instantaneously..."
            }
            spellCheck={false}
            className="min-h-[380px] max-h-[540px] w-full p-5 font-mono text-sm text-slate-900 bg-transparent focus:outline-none resize-y leading-relaxed text-left"
            dir="ltr"
          />
        </div>
      </div>

      {/* Bottom Live Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-100 border-t border-slate-200 text-xs text-slate-600 font-tajawal">
        <div className="flex items-center gap-4">
          <span>
            <strong className="text-slate-900">{wordCount}</strong>{" "}
            {isArabic ? "كلمة" : "words"}
          </span>
          <span>
            <strong className="text-slate-900">{charCount}</strong>{" "}
            {isArabic ? "حرف" : "characters"}
          </span>
        </div>
        <span>
          {isArabic
            ? "محرك متصفح محلي بالكامل • لا يتم حفظ أي بيانات"
            : "Local Browser Engine • No data leaves your device"}
        </span>
      </div>
    </div>
  );
}
