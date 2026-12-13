"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { siteDetails } from "../lib/site";
import { useLanguage } from "../lib/language";
import BrandMark from "./BrandMark";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  const { language, setLanguage, copy } = useLanguage();

  const closeMenu = () => setMenuOpen(false);
  const navigate = (href: string) => {
    closeMenu();
    if (pathname !== href) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };
  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
    closeMenu();
  };

  return (
    <motion.header
      className={`site-header${home ? " site-header-overlay" : " site-header-page"}`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <BrandMark label={copy.nav.brandHome} />
      <nav
        className={`hero-nav${menuOpen ? " hero-nav-open" : ""}`}
        id="primary-navigation"
        aria-label={copy.nav.navLabel}
      >
        <Link href="/" aria-current={home ? "page" : undefined} onClick={() => navigate("/")}>{copy.nav.home}</Link>
        <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={() => navigate("/about")}>{copy.nav.about}</Link>
        <Link
          href="/services"
          aria-current={pathname === "/services" ? "page" : undefined}
          onClick={() => navigate("/services")}
        >
          {copy.nav.services}
        </Link>
        <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => navigate("/contact")}>{copy.nav.contact}</Link>
        <button
          className="language-toggle"
          type="button"
          onClick={toggleLanguage}
          aria-label={copy.nav.switchLanguage}
        >
          {copy.nav.languageButton}
        </button>
      </nav>
      <div className="header-actions">
        <a className="header-call" href={`tel:${siteDetails.phoneNumbers[0].international}`}>
          <span className="header-call-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M5.2 2.8h2.3l1.2 3.1-1.6 1.5a12 12 0 0 0 5.5 5.5l1.5-1.6 3.1 1.2v2.3c0 .8-.7 1.5-1.5 1.5A13.2 13.2 0 0 1 3.7 4.3c0-.8.7-1.5 1.5-1.5Z" />
            </svg>
          </span>
          <span className="header-call-copy">
            <span>{copy.nav.call}</span>
            <strong>{siteDetails.phoneNumbers[0].display}</strong>
          </span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? " menu-toggle-open" : ""}`}
          type="button"
          aria-label={menuOpen ? copy.nav.close : copy.nav.open}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
}
