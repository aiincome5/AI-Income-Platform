import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "残土BANK OKINAWA｜沖縄県限定 残土マッチングサービス",
    template: "%s｜残土BANK OKINAWA",
  },
  description:
    "残土BANK OKINAWAは沖縄県限定の残土マッチングサービスです。建設発生土・盛土・埋戻し・造成用の残土を、出したい会社と欲しい農家・地主・企業をつなぎます。",
  keywords: [
    "残土 沖縄",
    "建設発生土",
    "盛土",
    "埋戻し",
    "造成",
    "残土処分",
    "残土マッチング",
    "沖縄 土",
  ],
  applicationName: "残土BANK OKINAWA",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "残土BANK OKINAWA",
    title: "残土BANK OKINAWA｜沖縄県限定 残土マッチングサービス",
    description:
      "残土を捨てるから価値ある資源へ。沖縄県限定の残土マッチングサービス。",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "残土BANK OKINAWA｜沖縄県限定 残土マッチングサービス",
    description: "残土を捨てるから価値ある資源へ。",
  },
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/icon-180.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f63e6",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <AuthProvider initialUser={user}>
          <ServiceWorkerRegister />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
