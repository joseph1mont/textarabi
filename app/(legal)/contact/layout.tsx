import type { Metadata } from "next";
import { getPageAlternates } from "@/lib/get-page-alternates";

export const metadata: Metadata = {
  title: "Contact Support | TextArabi",
  description:
    "Contact support for TextArabi feature optimization suggestions or layout alignment inquiries.",
  alternates: getPageAlternates("/contact/", "en"),
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
