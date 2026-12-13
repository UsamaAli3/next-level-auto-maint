import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "./components/WhatsAppButton";
import SiteIntroProvider from "./components/SiteIntroProvider";
import { LanguageProvider } from "./lib/language";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Next Level Auto Maint | Sharjah",
    template: "%s | Next Level Auto Maint",
  },
  description:
    "Detailing, polishing, PPF, ceramic coating, tinting, body kits, and accessories at Next Level Auto Maint in Sharjah.",
  icons: {
    icon: "/images/next-level-brand.png",
    apple: "/images/next-level-brand.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <SiteIntroProvider>
            {children}
            <WhatsAppButton />
          </SiteIntroProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
