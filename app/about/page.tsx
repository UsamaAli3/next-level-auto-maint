"use client";

import Image from "next/image";
import Link from "next/link";
import { FiInstagram } from "react-icons/fi";
import ArrowIcon from "../components/ArrowIcon";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { services, siteDetails } from "../lib/site";
import { useLanguage } from "../lib/language";

export default function AboutPage() {
  const { language, copy } = useLanguage();

  return (
    <main>
      <section className="subpage-hero about-hero">
        <Image
          src="/images/shop-front.jpg"
          alt={language === "ar" ? "ورشة نكست ليفل لصيانة السيارات في الشارقة" : "Next Level Auto Maint workshop in Sharjah"}
          fill
          priority
          sizes="100vw"
          className="subpage-hero-image"
        />
        <span className="subpage-hero-shade" />
        <SiteHeader />
        <div className="subpage-hero-copy">
          <p className="eyebrow"><span /> {copy.about.heroEyebrow}</p>
          <h1>{copy.about.heroTitleFirst}<br /><em>{copy.about.heroTitleSecond}</em></h1>
          <p>{copy.about.heroDescription}</p>
          {language === "en" && <span className="hero-arabic" dir="rtl" lang="ar">{siteDetails.arabicName}</span>}
        </div>
        <div className="subpage-hero-meta">
          <span>{copy.about.location}</span>
          <span>{copy.about.heroMeta}</span>
        </div>
      </section>

      <section className="about-intro">
        <Reveal className="about-intro-heading">
          <p className="eyebrow eyebrow-dark"><span /> {copy.about.introEyebrow}</p>
          <h2>{copy.about.introTitle}</h2>
        </Reveal>
        <Reveal className="about-intro-copy" delay={0.12}>
          <p>{copy.about.introFirst}</p>
          <p>{copy.about.introSecond}</p>
          <Link className="text-link" href="/contact">{copy.about.talk} <ArrowIcon direction="diagonal" /></Link>
        </Reveal>
      </section>

      <section className="about-image-band">
        <div className="about-image-band-photo">
          <Image
            src="/images/service-detail.jpg"
            alt={language === "ar" ? "سيارة ديفندر داخل ورشة نكست ليفل لصيانة السيارات" : "A Defender inside the Next Level Auto Maint workshop"}
            fill
            sizes="(max-width: 760px) 100vw, 55vw"
            className="about-workshop-photo"
          />
          <span className="image-caption">{copy.about.imageCaption}</span>
        </div>
        <Reveal className="about-image-note">
          <span className="about-note-index">NL / 01</span>
          <p className="eyebrow"><span /> {copy.about.noteEyebrow}</p>
          <h2>{copy.about.noteTitle}</h2>
          <p>{copy.about.noteDescription}</p>
          <Link className="text-link text-link-light" href="/contact">{copy.about.letsTalk} <ArrowIcon direction="diagonal" /></Link>
        </Reveal>
      </section>

      <section className="principles-section">
        <Reveal className="principles-heading">
          <p className="eyebrow eyebrow-dark"><span /> {copy.about.principlesEyebrow}</p>
          <h2>{copy.about.principlesTitle}</h2>
        </Reveal>
        <div className="principles-list">
          {copy.about.principles.map((principle, index) => (
            <Reveal className="principle-reveal" key={principle.number} delay={index * 0.08}>
              <article className="principle-item">
                <span>{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
                <ArrowIcon direction="diagonal" className="principle-arrow" />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-services">
        <div className="about-services-heading">
          <div>
              <p className="eyebrow"><span /> {copy.about.servicesEyebrow}</p>
              <h2>{copy.about.servicesTitle}</h2>
          </div>
          <Link className="text-link text-link-light" href="/services">
            {copy.about.allServices} <ArrowIcon direction="diagonal" />
          </Link>
        </div>
        <div className="about-service-tags">
          {services.map((service, index) => (
            <Reveal className="about-service-tag-wrap" key={service.number} delay={index * 0.05}>
              <Link className="about-service-tag" href="/contact">
                <span>{service.number}</span>
                <strong>{language === "ar" ? service.arabicTitle : service.title}</strong>
                <ArrowIcon direction="diagonal" className="about-service-arrow" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-social">
        <Reveal>
          <p className="eyebrow eyebrow-dark"><span /> {copy.about.socialEyebrow}</p>
          <h2>{copy.about.socialTitle}</h2>
        </Reveal>
        <a className="instagram-follow" href={siteDetails.instagramUrl} target="_blank" rel="noreferrer">
          <span className="instagram-mark" aria-hidden="true"><FiInstagram /></span>
          <span><strong>{siteDetails.instagramHandle}</strong><small>{copy.home.followersPosts}</small></span>
          <ArrowIcon direction="diagonal" className="instagram-follow-arrow" />
        </a>
      </section>

      <section className="about-cta">
        <p className="eyebrow"><span /> {copy.about.ctaEyebrow}</p>
        <h2>{copy.about.ctaTitle}</h2>
        <Link className="button button-accent" href="/contact">
          {copy.about.contact} <ArrowIcon direction="diagonal" />
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
