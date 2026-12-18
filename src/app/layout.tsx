import type { Metadata } from "next";
import {
  Noto_Sans,
  Noto_Sans_Gujarati,
  Noto_Sans_Meetei_Mayek,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Open_Sans,
} from "next/font/google";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/lib/i18n";
import { PortalProvider } from "@/lib/store";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-open-sans",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin", "devanagari"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-noto-gujarati",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-noto-tamil",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-noto-telugu",
  display: "swap",
});

const notoMeeteiMayek = Noto_Sans_Meetei_Mayek({
  subsets: ["meetei-mayek"],
  variable: "--font-noto-meetei",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Time Matter Digital Finance Pvt. Ltd. | Personal, Business, Home, Mortgage & Car Loans",
  description:
    "Apply online for Personal, Business, Home, Mortgage (LAP), and Car Loans with Smart EMI guidance, PAN/Aadhaar KYC readiness, and verified salary receipt processing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${notoSans.variable} ${notoGujarati.variable} ${notoTamil.variable} ${notoTelugu.variable} ${notoMeeteiMayek.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-[#0F2942] antialiased">
        <LanguageProvider>
          <PortalProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <AccessibilityMenu />
          </PortalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
