"use client";

import Link from "next/link";
import { getWhatsAppUrl, siteDetails } from "../lib/site";
import { useLanguage } from "../lib/language";
import ArrowIcon from "./ArrowIcon";
import BrandMark from "./BrandMark";

export default function SiteFooter() {
  const { language, copy } = useLanguage();
  const message =
    language === "ar"
      ? "مرحباً، أود الاستفسار عن خدماتكم."
      : "Hello, I would like to enquire about your services.";

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <BrandMark label={copy.nav.brandHome} />
          <p dir="rtl" lang="ar">{siteDetails.arabicName}</p>
        </div>
        <p className="footer-tagline">{copy.footer.tagline}</p>
        <div className="footer-contact">
          <Link href="/about">{copy.footer.about} <ArrowIcon direction="diagonal" /></Link>
          <Link href="/services">{copy.footer.services} <ArrowIcon direction="diagonal" /></Link>
          <Link href="/contact">{copy.footer.contact} <ArrowIcon direction="diagonal" /></Link>
          <a href={getWhatsAppUrl(message)} target="_blank" rel="noreferrer">
            {copy.footer.whatsapp} <ArrowIcon direction="diagonal" />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-wordmark">
          <strong><span>NEXT</span><em>LEVEL</em></strong>
          <small>AUTO MAINT</small>
        </span>
        <span>{copy.footer.location}</span>
        <Link href="/contact">{copy.footer.getInTouch}</Link>
      </div>
    </footer>
  );
}
