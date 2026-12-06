import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { IntroSplash } from "@/components/IntroSplash";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingControls } from "@/components/FloatingControls";
import { clinicInfo } from "@/content/clinic";
import { getClinicJsonLd } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF4F2",
};

export const metadata: Metadata = {
  metadataBase: new URL(clinicInfo.domain),
  title: "Doctor Skinn Clinic | Best skin and hair clinic in Pune",
  description:
    "Doctor Skinn Clinic – Skincare Solutions by Dr. Namrata Y. Bhosale in Ravet, Pune. Skin, hair restoration, laser hair removal, acne & pigmentation care.",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = getClinicJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF4F2] text-[#2B2A28] selection:bg-[#F4E1DF] selection:text-[#2B2A28]">
        {/* Subtle editorial paper-grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-30 opacity-[0.028]"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Providers>
          <IntroSplash />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingControls />
        </Providers>
      </body>
    </html>
  );
}
