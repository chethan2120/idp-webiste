import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import Hud from "@/components/hud/Hud";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/shared/SmoothScroll";
import MotionRoot from "@/components/shared/MotionRoot";
import JsonLd from "@/components/shared/JsonLd";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { orgSchema } from "@/lib/schema";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#151713",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Adds .js-motion before paint so reveal targets can start hidden (skipped for reduced motion / no JS).
// On a first Home visit per session it also flags the frosted intro (data-intro / data-loading).
const motionFlag = `try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');if(location.pathname==='/'&&sessionStorage.getItem('idp-intro')!=='1'){d.dataset.intro='1';d.dataset.loading='1'}}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={`${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-lime px-5 py-3 font-medium text-lime-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <MotionRoot />
        <main id="main">{children}</main>
        <Footer />
        <div className="grain-overlay" aria-hidden />
        <Hud />
        <JsonLd data={orgSchema} />
      </body>
    </html>
  );
}
