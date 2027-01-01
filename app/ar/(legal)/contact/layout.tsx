import type { Metadata } from "next";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "اتصل بنا والدعم الفني | تيكست عربي",
  description:
    "تواصل مع فريق دعم تيكست عربي لاقتراح ميزات جديدة أو الإبلاغ عن أي مشكلة تقنية.",
  alternates: getPageAlternates("/contact/", "ar"),
};

export default function ArabicContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
