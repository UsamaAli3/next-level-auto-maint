"use client";

import Link from "next/link";
import { FiInstagram, FiMapPin, FiPhone } from "react-icons/fi";
import ArrowIcon from "../components/ArrowIcon";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { getWhatsAppUrl, siteDetails } from "../lib/site";
import { useLanguage } from "../lib/language";

export default function ContactPage() {
  const { language, copy } = useLanguage();

  return (
    <main>
      <section className="contact-hero">
        <SiteHeader />
        <div className="contact-hero-copy">
          <p className="eyebrow"><span /> {copy.contact.heroEyebrow}</p>
          <h1>{copy.contact.heroTitleFirst}<br /><em>{copy.contact.heroTitleSecond}</em></h1>
          <p>{copy.contact.heroDescription}</p>
        </div>
        <div className="subpage-hero-meta">
          <span>{copy.contact.location}</span>
          <span>{copy.contact.heroMeta}</span>
        </div>
      </section>

      <section className="contact-main">
        <Reveal className="contact-form-panel">
          <p className="eyebrow eyebrow-dark"><span /> {copy.contact.formEyebrow}</p>
          <h2>{copy.contact.formTitle}</h2>
          <p className="contact-form-intro">{copy.contact.formIntro}</p>
          <ContactForm />
        </Reveal>

        <Reveal className="contact-details-panel" delay={0.1}>
          <p className="eyebrow"><span /> {copy.contact.detailsEyebrow}</p>
          <h2>{copy.contact.detailsTitle}</h2>
          <a className="contact-address" href={siteDetails.mapUrl} target="_blank" rel="noreferrer">
            <span className="contact-detail-icon" aria-hidden="true"><FiMapPin /></span>
            <span>
              <small>{copy.contact.visitWorkshop}</small>
              <strong>{language === "ar" ? "المنطقة الصناعية ١٧" : copy.contact.area}</strong>
              <span>{copy.contact.city}</span>
              <span>{siteDetails.plusCode}</span>
            </span>
            <ArrowIcon direction="diagonal" className="contact-detail-arrow" />
          </a>
          <div className="contact-phones">
            <span className="contact-detail-icon" aria-hidden="true"><FiPhone /></span>
            <div>
              <small>{copy.contact.callTeam}</small>
              {siteDetails.phoneNumbers.map((phone) => (
                <a href={`tel:${phone.international}`} key={phone.international}>{phone.display}</a>
              ))}
            </div>
          </div>
          <a className="contact-social" href={siteDetails.instagramUrl} target="_blank" rel="noreferrer">
            <span className="instagram-mark" aria-hidden="true"><FiInstagram /></span>
            <span><small>{copy.contact.followWork}</small><strong>{siteDetails.instagramHandle}</strong></span>
            <ArrowIcon direction="diagonal" className="contact-detail-arrow" />
          </a>
          <a
            className="contact-whatsapp-link"
            href={getWhatsAppUrl(
              language === "ar"
                ? "مرحباً، لدي استفسار إلى نكست ليفل لصيانة السيارات."
                : "Hello, I have an enquiry for Next Level Auto Maint.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            {copy.contact.whatsapp} <ArrowIcon direction="diagonal" />
          </a>
        </Reveal>
      </section>

      <section className="contact-bottom">
        <p>{copy.contact.quickQuestion}</p>
        <Link className="text-link text-link-light" href={`tel:${siteDetails.phoneNumbers[0].international}`}>
          {copy.contact.call} {siteDetails.phoneNumbers[0].display} <ArrowIcon direction="diagonal" />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
