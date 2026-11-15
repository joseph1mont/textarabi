// app/(legal)/layout.tsx
import React from "react";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50" dir="ltr">
      {/* Dynamic Content Area */}
      <main className="flex-grow w-full">{children}</main>
    </div>
  );
}
