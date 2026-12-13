import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | اتصل بنا",
  description:
    "Contact Next Level Auto Maint for automotive care and detailing in Sharjah, United Arab Emirates.",
};

export default function ContactLayout({ children }: LayoutProps<"/contact">) {
  return children;
}
