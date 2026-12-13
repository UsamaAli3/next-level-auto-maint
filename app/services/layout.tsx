import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | خدماتنا",
  description:
    "Explore detailing, paint protection film, ceramic coating, window tinting, body kits, and accessories at Next Level Auto Maint in Sharjah.",
};

export default function ServicesLayout({ children }: LayoutProps<"/services">) {
  return children;
}
