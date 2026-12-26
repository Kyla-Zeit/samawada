// app/layout.tsx
import "./globals.css"; // keep this
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Work_Sans as WorkSans, Open_Sans as OpenSans } from "next/font/google";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const workSans = WorkSans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

const openSans = OpenSans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samawada Concept Demo - Clean Water for East Africa",
  description:
    "Portfolio concept demo of a clean-water nonprofit website. Not an official Samawada website, and the donation form does not process payments.",
  openGraph: {
    title: "Samawada Concept Demo - Clean Water for East Africa",
    description:
      "Providing access to clean water to underserved communities in East Africa.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${workSans.variable} ${openSans.variable} antialiased`}>
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  <div role="note" style={{ background: "#111827", color: "#fff", padding: "10px 16px", textAlign: "center", fontSize: 14, lineHeight: 1.5, position: "relative", zIndex: 9999 }}>Portfolio concept demo — not an official Samawada website. The donation form does not process payments, and contact details are sample content.</div>
  <Header />
  <main>{children}</main>
  <Footer />
</ThemeProvider>

      </body>
    </html>
  );
}
