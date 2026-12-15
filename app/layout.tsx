import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "모아계산 — 부동산·지원금·생활금융 계산기·가이드 12종",
    template: "%s | 모아계산",
  },
  description: SITE.description,
  keywords: [
    "계산기",
    "임대수익률 계산기",
    "대출이자 계산기",
    "DSR 계산기",
    "청약 가점 계산기",
    "중개수수료 계산기",
    "취득세 계산기",
    "연봉 실수령액",
    "퇴직금 계산기",
    "예적금 이자 계산기",
    "부가세 계산기",
    "정부지원금 조회",
  ],
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE.url,
    siteName: SITE.name,
    title: "모아계산 — 부동산·지원금·생활금융 계산기·가이드 12종",
    description: SITE.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "모아계산 — 부동산·지원금·생활금융 계산기를 한곳에",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "모아계산 — 부동산·지원금·생활금융 계산기",
    description: SITE.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  other: {
    "google-adsense-account": SITE.adsenseClient,
    "format-detection": "telephone=no",
  },
  category: "finance",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c1a2c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main">
          본문 바로가기
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Script
          async
          strategy="afterInteractive"
          src={SITE.adsenseScript}
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
