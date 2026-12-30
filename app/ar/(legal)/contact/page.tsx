// file path: app/ar/%28legal-ar%29/contact/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Send,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2,
} from "lucide-react";

export default function ContactFormAR() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "الدعم الفني للأدوات",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "e467fd3a-2778-48f2-9cad-62f3521515c4",
          name: formState.name,
          email: formState.email,
          subject: formState.subject,
          message: formState.message,
          from_name: "TextArabi Arabic Contact Support",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        setFormState({
          name: "",
          email: "",
          subject: "الدعم الفني للأدوات",
          message: "",
        });
      } else {
        setErrorMessage(
          result.message ||
            "حدث خطأ غير متوقع أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.",
        );
      }
    } catch (error) {
      console.error("Web3Forms Server Error:", error);
      setErrorMessage(
        "حدث خطأ في الاتصال بالخادم. يرجى التحقق من اتصالك والمحاولة لاحقاً.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "الاتصال بالدعم الفني | تيكست عربي",
      description:
        "تواصل مع دعم تيكست عربي لتقديم مقترحات تحسين ميزات معالجة النصوص أو الإبلاغ عن أخطاء التنسيق.",
      url: "https://textarabi.com/ar/contact",
      inLanguage: "ar",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "الرئيسية",
          item: "https://textarabi.com/ar",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "اتصل بنا",
          item: "https://textarabi.com/ar/contact",
        },
      ],
    },
  ];

  return (
    <div
      className="max-w-5xl mx-auto px-4 py-12 md:py-16 font-tajawal text-slate-800"
      dir="rtl"
    >
      {/* Schema.org Structured Data */}
      {jsonLd.map((schema, index) => (
        <script
          key={`contact-ar-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Back to Application Link (Fixed arrow direction for RTL) */}
      <div className="mb-8">
        <Link
          href="/ar"
          className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors group"
        >
          <ArrowRight className="w-4 h-4 transition-transform group-hover:-translate-x-[4px]" />
          <span>العودة إلى التطبيق الرئيسي</span>
        </Link>
      </div>

      {/* Master Two-Column Grid Setup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Context Details */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              الاتصال بالدعم الفني
            </h1>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              هل لديك اقتراح لتحسين ميزات تحرير النصوص أو تود الإبلاغ عن مشكلة
              في تنسيق وواجهات الويب؟ موقع تيكست عربي يُدار بواسطة شركة{" "}
              <span className="font-sans font-semibold" dir="ltr">
                Freelance Web Design USA LLC
              </span>
              . نحن هنا دائماً لمساعدة وتطوير منظومة الويب العربية.
            </p>
          </div>

          <hr className="border-slate-200 my-4" />

          {/* Feature Card 1 */}
          <div className="border border-slate-200/80 bg-white rounded-xl shadow-xs p-4 flex items-start gap-4">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm md:text-base mb-0.5">
                خصوصية بيانات آمنة تماماً
              </h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                تشتغل جميع برمجيات المعالجة بالكامل محلياً داخل بيئة تشغيل
                جهازك. تُستخدم بيانات الاتصال فقط لحل استفسارك وفقاً لـ{" "}
                <Link
                  href="/ar/privacy-policy"
                  className="text-blue-600 hover:underline"
                >
                  سياسة الخصوصية
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="border border-slate-200/80 bg-white rounded-xl shadow-xs p-4 flex items-start gap-4">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl shrink-0 mt-0.5">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm md:text-base mb-0.5">
                سرعة الاستجابة والرد
              </h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                تقوم فرق التطوير بمراجعة التذاكر دورياً وبشكل متكرر. تتلقى
                الاستفسارات التقنية تحديثات وإجابات في غضون 24 إلى 48 ساعة عمل
                كحد أقصى.
              </p>
            </div>
          </div>

          {/* Publisher Trust Info */}
          <div className="border border-slate-200/80 bg-white rounded-xl shadow-xs p-4 flex items-start gap-4">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 mt-0.5">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm md:text-base mb-0.5">
                معلومات الناشر والاعتماد
              </h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                تعرف على الخلفية الهندسية ومعايير الجودة عبر{" "}
                <Link
                  href="/ar/about"
                  className="text-blue-600 hover:underline"
                >
                  صفحة من نحن ومعلومات الناشر
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Form Container */}
        <div className="lg:col-span-7">
          <div className="border border-slate-200 rounded-2xl bg-white p-6 md:p-8 shadow-2xs">
            {isSuccess ? (
              <div className="text-center py-8 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-2">
                  تم إرسال رسالتك بنجاح!
                </h2>
                <p className="text-slate-600 text-sm md:text-base max-w-md mx-auto mb-6 leading-relaxed">
                  شكراً لتقديمك مدخلات هندسية تساهم في صقل حزمة الأدوات الخاصة
                  بنا. تم تسجيل مسار المشكلة وسيتواصل معك فريق الدعم قريباً
                  جداً.
                </p>
                <Button
                  variant="outline"
                  className="border-slate-200 hover:bg-slate-50 font-bold px-5 cursor-pointer rounded-xl text-slate-700"
                  onClick={() => setIsSuccess(false)}
                >
                  إرسال استفسار آخر
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Dual Form Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-slate-700 font-bold text-sm"
                    >
                      الاسم الكامل / المعرف البرمجي
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      placeholder="مثال: أحمد المطور"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="h-11 border-slate-200 focus-visible:ring-blue-500 bg-slate-50/30 rounded-lg text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-slate-700 font-bold text-sm"
                    >
                      البريد الإلكتروني
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="h-11 border-slate-200 focus-visible:ring-blue-500 bg-slate-50/30 rounded-lg text-sm font-sans"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Subject Line Selection */}
                <div className="space-y-2">
                  <Label
                    htmlFor="subject"
                    className="text-slate-700 font-bold text-sm"
                  >
                    تصنيف رسالتك
                  </Label>
                  <select
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    className="w-full h-11 bg-slate-50/30 border border-slate-200 rounded-lg px-3 text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500 font-bold"
                  >
                    <option value="الدعم الفني للأدوات">
                      الدعم الفني للموقع والأدوات
                    </option>
                    <option value="الإبلاغ عن خطأ برمجي">
                      الإبلاغ عن خطأ في معالجة النصوص
                    </option>
                    <option value="امتثال أدسنس والشراكات">
                      استفسار تجاري أو امتثال أدسنس
                    </option>
                    <option value="اقتراح تطويري">
                      اقتراح إضافة محرك أو ميزة جديدة
                    </option>
                  </select>
                </div>

                {/* Message Content */}
                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="text-slate-700 font-bold text-sm"
                  >
                    محتوى الرسالة
                  </Label>
                  <Textarea
                    id="message"
                    required
                    placeholder="يرجى وصف أفكار التحسين أو مشاركة تفاصيل المشكلة التقنية بوضوح..."
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="border-slate-200 focus-visible:ring-blue-500 bg-slate-50/30 rounded-lg text-sm resize-none min-h-[140px] leading-relaxed"
                  />
                </div>

                {errorMessage && (
                  <p className="text-sm font-semibold text-rose-600 animate-in fade-in duration-150">
                    {errorMessage}
                  </p>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-11 rounded-xl transition-all duration-150 gap-2 cursor-pointer shadow-xs disabled:opacity-75 text-sm"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>إرسال الرسالة بشكل آمن</span>
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
