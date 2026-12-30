// file path: components/SpeechPlayer.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

interface SpeechPlayerProps {
  lang?: "en" | "ar";
  initialText?: string;
}

const PRIORITY_PREFIXES = ["ar", "en", "fr"];

function getPriorityScore(voiceLang: string): number {
  const normalized = voiceLang.toLowerCase();
  const idx = PRIORITY_PREFIXES.findIndex((prefix) =>
    normalized.startsWith(prefix),
  );
  return idx === -1 ? PRIORITY_PREFIXES.length : idx;
}

function splitIntoChunks(input: string, maxLen = 220): string[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  const sentenceMatches = trimmed.match(/[^.!?؟。\n]+[.!?؟。\n]*|[^\n]+/g);
  const rawSegments = sentenceMatches ?? [trimmed];
  const chunks: string[] = [];

  for (const segment of rawSegments) {
    const clean = segment.trim();
    if (!clean) continue;

    if (clean.length <= maxLen) {
      chunks.push(clean);
    } else {
      for (let i = 0; i < clean.length; i += maxLen) {
        chunks.push(clean.slice(i, i + maxLen).trim());
      }
    }
  }

  return chunks;
}

export default function SpeechPlayer({
  lang = "en",
  initialText,
}: SpeechPlayerProps) {
  const isArabicUI = lang === "ar";
  const defaultSample = isArabicUI
    ? "مرحبًا بك في أداة تحويل النص إلى كلام على منصة TextArabi. اكتب أو الصق نصًا بالعربية أو الإنجليزية أو الفرنسية للاستماع إليه مباشرة في المتصفح."
    : "Welcome to the browser-native Text-to-Speech tool on TextArabi. Enter or paste Arabic, English, or French text to listen directly in your browser.";

  const [text, setText] = useState(initialText ?? defaultSample);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const cancelledRef = useRef(false);

  const isSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      const sorted = [...available].sort((a, b) => {
        const diff = getPriorityScore(a.lang) - getPriorityScore(b.lang);
        if (diff !== 0) return diff;
        return a.name.localeCompare(b.name);
      });

      setVoices(sorted);

      if (sorted.length > 0 && !selectedVoiceURI) {
        const preferred =
          sorted.find((v) => v.lang.toLowerCase().startsWith("ar")) ??
          sorted[0];
        setSelectedVoiceURI(preferred.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      cancelledRef.current = true;
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, [isSupported, selectedVoiceURI]);

  const activeVoice = useMemo(
    () => voices.find((v) => v.voiceURI === selectedVoiceURI) ?? null,
    [voices, selectedVoiceURI],
  );

  const handleStop = () => {
    cancelledRef.current = true;
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setStatusMessage("");
  };

  const handleClear = () => {
    handleStop();
    setText("");
  };

  const handleSpeak = () => {
    if (!isSupported) {
      setStatusMessage(
        isArabicUI
          ? "ميزة تحويل النص إلى كلام غير مدعومة في هذا المتصفح."
          : "Browser speech synthesis is not supported in this browser.",
      );
      return;
    }

    const chunks = splitIntoChunks(text);
    if (chunks.length === 0) return;

    cancelledRef.current = false;
    window.speechSynthesis.cancel();
    setStatusMessage("");
    setIsSpeaking(true);

    const speakNext = (index: number) => {
      if (cancelledRef.current || index >= chunks.length) {
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = activeVoice?.lang || (isArabicUI ? "ar-SA" : "en-US");
      utterance.rate = rate;
      utterance.pitch = pitch;
      if (activeVoice) {
        utterance.voice = activeVoice;
      }

      utterance.onend = () => {
        speakNext(index + 1);
      };

      utterance.onerror = () => {
        if (!cancelledRef.current) {
          setStatusMessage(
            isArabicUI
              ? "تعذر تشغيل الصوت على هذا الجهاز. جرّب صوتًا آخر أو متصفحًا مختلفًا."
              : "Unable to play speech on this device. Try selecting another voice or browser.",
          );
        }
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext(0);
  };

  return (
    <div dir={isArabicUI ? "rtl" : "ltr"} className="max-w-5xl mx-auto px-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5 font-tajawal">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            {isArabicUI
              ? "يدعم العربية (ar) والإنجليزية (en) والفرنسية (fr) واللغات المتاحة على جهازك"
              : "Supports Arabic (ar), English (en), French (fr), and other device-available languages"}
          </span>
          <span>
            {isArabicUI
              ? `عدد الأحرف: ${text.length}`
              : `Characters: ${text.length}`}
          </span>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          dir="auto"
          placeholder={
            isArabicUI
              ? "اكتب أو الصق النص هنا (عربي، إنجليزي، فرنسي...)"
              : "Type or paste text here (Arabic, English, French...) "
          }
          className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-base text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <label className="block text-sm font-semibold text-slate-700">
            <span className="block mb-1">
              {isArabicUI ? "الصوت واللغة:" : "Voice & Language:"}
            </span>
            <select
              value={selectedVoiceURI}
              onChange={(e) => setSelectedVoiceURI(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {voices.length === 0 ? (
                <option value="">
                  {isArabicUI ? "الصوت الافتراضي (ar-SA)" : "Default Voice"}
                </option>
              ) : (
                voices.map((voice) => (
                  <option key={voice.voiceURI} value={voice.voiceURI}>
                    {voice.name} ({voice.lang})
                  </option>
                ))
              )}
            </select>
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            <span className="block mb-1">
              {isArabicUI
                ? `السرعة: ${rate.toFixed(1)}x`
                : `Speed: ${rate.toFixed(1)}x`}
            </span>
            <input
              type="range"
              min="0.6"
              max="1.5"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="w-full accent-blue-600"
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            <span className="block mb-1">
              {isArabicUI
                ? `طبقة الصوت: ${pitch.toFixed(1)}`
                : `Pitch: ${pitch.toFixed(1)}`}
            </span>
            <input
              type="range"
              min="0.7"
              max="1.3"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full accent-blue-600"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSpeak}
              disabled={isSpeaking || !text.trim()}
              className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-xs disabled:opacity-50"
            >
              {isSpeaking
                ? isArabicUI
                  ? "جاري القراءة..."
                  : "Speaking..."
                : isArabicUI
                  ? "استمع الآن"
                  : "Listen Now"}
            </button>

            <button
              type="button"
              onClick={handleStop}
              disabled={!isSpeaking}
              className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold disabled:opacity-50"
            >
              {isArabicUI ? "إيقاف" : "Stop"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold"
            >
              {isArabicUI ? "مسح النص" : "Clear"}
            </button>
          </div>

          <span className="text-xs text-slate-500">
            {isArabicUI
              ? "معالجة محلية في المتصفح بدون إرسال بيانات إلى خادم"
              : "100% client-side in browser with zero server uploads"}
          </span>
        </div>

        {statusMessage ? (
          <p className="text-sm font-medium text-amber-700">{statusMessage}</p>
        ) : null}
      </div>
    </div>
  );
}
