import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | من نحن",
  description:
    "Get to know Next Level Auto Maint, an automotive service and detailing destination in Sharjah's Industrial Area 17.",
};

export default function AboutLayout({ children }: LayoutProps<"/about">) {
  return children;
}
