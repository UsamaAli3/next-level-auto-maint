"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "../components/ArrowIcon";
import Reveal from "../components/Reveal";
import ServiceIcon from "../components/ServiceIcon";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SpotlightCard from "../components/SpotlightCard";
import { services, siteDetails } from "../lib/site";
import { useLanguage } from "../lib/language";

export default function ServicesPage() {
  const { language, copy } = useLanguage();

  return (
    <main>
      <section className="subpage-hero services-hero">
        <Image
          src="/images/service-detail.jpg"
          alt={language === "ar" ? "العناية بسيارة في نكست ليفل لصيانة السيارات" : "A vehicle being finished at Next Level Auto Maint"}
          fill
          priority
          sizes="100vw"
          className="subpage-hero-image"
        />
        <span className="subpage-hero-shade" />
        <SiteHeader />
        <div className="subpage-hero-copy">
          <p className="eyebrow"><span /> {copy.services.heroEyebrow}</p>
          <h1>{copy.services.heroTitleFirst}<br /><em>{copy.services.heroTitleSecond}</em></h1>
          <p>{copy.services.heroDescription}</p>
          <Link className="button button-accent" href="#services-list">
            {copy.services.explore} <ArrowIcon direction="down" />
          </Link>
        </div>
        <div className="subpage-hero-meta">
          <span>{language === "ar" ? "المنطقة الصناعية ١٧ · الشارقة" : siteDetails.shortAddress.toUpperCase()}</span>
          <span>{copy.services.location}</span>
        </div>
      </section>

      <section className="services-section services-page-section" id="services-list">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow eyebrow-dark"><span /> {copy.services.listEyebrow}</p>
            <h2>{copy.services.listTitle}</h2>
          </div>
          <p className="section-intro">{copy.services.listDescription}</p>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => {
            const title = language === "ar" ? service.arabicTitle : service.title;
            const description = language === "ar" ? service.arabicDescription : service.description;
            const tag = language === "ar" ? service.arabicTag : service.tag;

            return (
              <Reveal className="service-reveal" key={service.number} delay={index * 0.06}>
              <SpotlightCard className="service-card">
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">
                    <ServiceIcon kind={service.icon} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="service-card-bottom">
                  <span>{tag}</span>
                  <Link href="/contact" aria-label={`${copy.services.enquire} ${title}`}>
                    <ArrowIcon direction="diagonal" />
                  </Link>
                </div>
              </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
        <div className="services-cta">
          <p>{copy.services.haveIdea}</p>
          <Link className="text-link" href="/contact">
            {copy.services.tellUs} <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="about-cta">
        <p className="eyebrow"><span /> {copy.services.ctaEyebrow}</p>
        <h2>{copy.services.ctaTitle}</h2>
        <Link className="button button-accent" href="/contact">
          {copy.services.talk} <ArrowIcon direction="diagonal" />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
