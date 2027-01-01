// file path: app/layout.tsx
import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://textarabi.com"),
  title: "Arabic Text Developer Utilities & Counter | TextArabi",
  description:
    "Advanced text processing tools, code cleaners, and SEO optimization utilities engineered for fast performance and programmatic monetization.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className="bg-slate-50 min-h-screen antialiased">
      <head>
        <link rel="preconnect" href="https://googleapis.com" />
        <link
          rel="preconnect"
          href="https://gstatic.com"
          crossOrigin="anonymous"
        />
        <link href="https://googleapis.com" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col text-slate-800 font-sans">
        {/* Official Grow Installation Script */}
        <Script
          id="grow-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !(function(){
                window.growMe || ((window.growMe = function(e){window.growMe._.push(e);}),(window.growMe._=[]));
                var e = document.createElement("script");
                e.type = "text/javascript";
                e.src = "https://faves.grow.me/main.js";
                e.defer = !0;
                e.setAttribute("data-grow-faves-site-id","U2l0ZTo3ZTM0ZjQ2Ni0wM2Y5LTRlN2ItOTY5OS1kMThlMTgyN2ZmMzI=");
                var t = document.getElementsByTagName("script")[0];
                t.parentNode.insertBefore(e,t);
              })();
            `,
          }}
        />
        <GoogleAnalytics gaId="G-M3KFLTY6T7" />
        <Navbar />
        {children}
        <Footer lang="en" />
      </body>
    </html>
  );
}
