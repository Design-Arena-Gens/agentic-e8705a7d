import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "مرحبا | دليل التحيات العربية",
  description:
    "اكتشف أجمل طرق التحية باللغة العربية بحسب السياق واللهجة والشخص الذي تخاطبه.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={notoSansArabic.variable}>
        {children}
      </body>
    </html>
  );
}
