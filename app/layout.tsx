// المسار: bus-tracker/app/layout.tsx

import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import Navbar from "@/components/layout/Navbar"; // استخدام المسار النسبي المباشر
import Footer from "@/components/layout/Footer"; // استخدام المسار النسبي المباشر
import "./globals.css";

const lexend = Lexend({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  title: "متتبع باصات الجامعة",
  description: "نظام تشاركي ذكي لتتبع حافلات الجامعة وتقليل وقت الانتظار",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={lexend.variable}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" />
      </head>
      <body className="font-sans antialiased selection:bg-secondary-container selection:text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}