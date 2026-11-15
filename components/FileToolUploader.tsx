// file path: components/FileToolUploader.tsx
"use client";

import { useState } from "react";
import BuyMeACoffeeButton from "@/components/BuyMeACoffeeButton";

interface FileToolUploaderProps {
  title?: string;
  acceptedExtensions?: string;
  lang?: "en" | "ar";
}

const translations = {
  en: {
    privacyTitle: "100% Secure & Private:",
    privacyDesc:
      "Your files are processed entirely inside your browser memory. Data is never uploaded to any remote server or stored.",
    actionLabel: "Action Mode:",
    stripOpt: "Strip Tatweel / Keshida (Remove ـ)",
    addOpt: "Add Tatweel Elongation (Insert ـ)",
    btnSubmit: "Process File & Download Instant Output",
    btnLoading: "Processing File...",
    successTitle: "🎉 Download Complete!",
    successDesc:
      "Your file has been cleaned and downloaded successfully for free. If TextArabi saved you time, a $5 suggested contribution helps support ongoing development!",
  },
  ar: {
    privacyTitle: "آمن وخصوصية 100%:",
    privacyDesc:
      "تتم معالجة ملفاتك بالكامل داخل ذاكرة متصفحك. لا يتم رفع البيانات إلى أي خادم خارجي أو حفظها نهائياً.",
    actionLabel: "نمط المعالجة:",
    stripOpt: "حذف التطويل / الكشيدة (إزالة ـ)",
    addOpt: "إضافة التطويل (زرع ـ)",
    btnSubmit: "معالجة الملف وتحميل النتيجة فورياً",
    btnLoading: "جاري معالجة الملف...",
    successTitle: "🎉 اكتمل التحميل بنجاح!",
    successDesc:
      "تم تنظيف ملفك وتنزيله بنجاح مجانًا. إذا وفرت عليك أداة TextArabi الوقت، فإن دعمًا مقترحًا بقيمة 5$ يساعدنا في استمرار التطوير!",
  },
};

export default function FileToolUploader({
  title = "Batch Process Document File",
  acceptedExtensions = ".txt,.srt,.csv",
  lang = "en",
}: FileToolUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"strip" | "add">("strip");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = translations[lang];
  const isRtl = lang === "ar";

  const handleProcessAndDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // 1. Read file directly in browser memory
      const text = await file.text();

      // 2. Perform character replacement logic
      let processedText = text;
      if (mode === "strip") {
        // Strip Unicode Tatweel (U+0640)
        processedText = text.replace(/\u0640/g, "");
      } else {
        // Simple Tatweel insertion demo between characters
        processedText = text.replace(/([بتثجحخسشصضطظعغفقكلمنهي])/g, "$1ـ");
      }

      // 3. Trigger immediate client-side download
      const blob = new Blob([processedText], {
        type: "text/plain;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `fixed-${file.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setSuccess(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Error processing file.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs max-w-3xl mx-auto"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <h3 className="text-xl font-bold font-cairo text-slate-900 mb-2">
        {title}
      </h3>

      {/* Privacy Guarantee Badge */}
      <div className="flex items-center gap-2 mb-4 p-3 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-100">
        <span className="text-base">🔒</span>
        <span>
          <strong>{t.privacyTitle}</strong> {t.privacyDesc}
        </span>
      </div>

      <form onSubmit={handleProcessAndDownload} className="space-y-4">
        <div className="flex gap-4 items-center mb-2">
          <label className="text-sm font-medium text-slate-700">
            {t.actionLabel}
          </label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as "strip" | "add")}
            className="text-sm border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="strip">{t.stripOpt}</option>
            <option value="add">{t.addOpt}</option>
          </select>
        </div>

        <input
          type="file"
          accept={acceptedExtensions}
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block w-full text-sm text-slate-500 file:ml-4 file:mr-0 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
        />

        <button
          type="submit"
          disabled={!file || loading}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl disabled:opacity-50 transition-colors shadow-xs cursor-pointer"
        >
          {loading ? t.btnLoading : t.btnSubmit}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">
          {error}
        </div>
      )}

      {/* Post-Download Support Prompt with BMC Button */}
      {success && (
        <div className="mt-6 p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3 animate-fade-in">
          <h4 className="font-bold text-emerald-900 text-lg">
            {t.successTitle}
          </h4>
          <p className="text-sm text-emerald-700 max-w-lg mx-auto font-tajawal">
            {t.successDesc}
          </p>
          <div className="pt-2 flex justify-center">
            <BuyMeACoffeeButton />
          </div>
        </div>
      )}
    </div>
  );
}
