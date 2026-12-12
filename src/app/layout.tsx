import type { Metadata, Viewport } from "next";
import { Archivo, UnifrakturMaguntia } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BagDrawer } from "@/components/BagDrawer";
import { StoreProvider } from "@/lib/store";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-sans", display: "swap" });
const goth = UnifrakturMaguntia({ subsets: ["latin"], weight: "400", variable: "--f-goth", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "OUTLAW Apparel 1988 — Official Store", template: "%s — OUTLAW Apparel 1988" },
  description:
    "Official store of OUTLAW Apparel 1988 by Amira Outlaw — Jersey City, NJ. Limited drops, 1 of 1s, Varsity Collection. Built for the ones who move different.",
  openGraph: { type: "website", siteName: "OUTLAW Apparel 1988", locale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${goth.variable}`}>
      <body>
        <StoreProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <div className="topbar">
            <span>Varsity Collection — out now</span>
            <span className="topbar__dot" aria-hidden />
            <span>DM to order · free shipping / delivery</span>
          </div>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
