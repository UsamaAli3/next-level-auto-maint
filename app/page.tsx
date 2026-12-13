"use client";

import Image from "next/image";
import Link from "next/link";
import { FiInstagram, FiMapPin, FiPhone } from "react-icons/fi";
import ArrowIcon from "./components/ArrowIcon";
import Reveal from "./components/Reveal";
import ScrollVideo from "./components/ScrollVideo";
import SiteFooter from "./components/SiteFooter";
import { siteDetails } from "./lib/site";
import { useLanguage } from "./lib/language";

export default function Home() {
  const { language, copy } = useLanguage();

  return (
    <main>
      <ScrollVideo
        src="/videos/scroll-video-scrub.mp4"
        mobileSrc="/videos/scroll-video-mobile.mp4"
        label={copy.video.label}
      />

      <section className="trust-strip" aria-label={copy.home.trustLabel}>
        <div className="trust-item">
          <span className="trust-icon instagram-symbol" aria-hidden="true"><FiInstagram /></span>
          <span>
            <strong>{copy.home.followers}</strong>
            <small>{copy.home.followWork}</small>
          </span>
        </div>
        <span className="trust-divider" aria-hidden="true" />
        <div className="trust-item">
          <span className="trust-number">06</span>
          <span>
            <strong>{copy.home.detailCare}</strong>
            <small>{copy.home.madeDrive}</small>
          </span>
        </div>
        <span className="trust-divider" aria-hidden="true" />
        <div className="trust-item trust-location">
          <span className="trust-icon" aria-hidden="true"><FiMapPin /></span>
          <span>
            <strong>{copy.home.location}</strong>
            <small>{copy.home.industrial}</small>
          </span>
        </div>
        <a className="trust-link" href={siteDetails.mapUrl} target="_blank" rel="noreferrer">
          {copy.home.directions} <ArrowIcon direction="diagonal" />
        </a>
      </section>

      <section className="craft-section" id="our-standard">
        <Reveal className="craft-image-wrap">
          <Image
            src="/images/service-detail.jpg"
            alt={language === "ar" ? "لاند روفر ديفندر داخل ورشة نكست ليفل" : "Land Rover Defender in the Next Level workshop"}
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            className="craft-image"
          />
          <span className="image-caption">{copy.home.imageCaption}</span>
        </Reveal>
        <Reveal className="craft-copy" delay={0.12}>
          <p className="eyebrow"><span /> {copy.home.approach}</p>
          <h2>{copy.home.craftTitle}</h2>
          <p className="craft-description">{copy.home.craftDescription}</p>
          <Link className="text-link text-link-light" href="/about">
            {copy.home.meetUs} <ArrowIcon />
          </Link>
        </Reveal>
      </section>

      <section className="about-preview">
        <Reveal className="about-preview-copy">
          <p className="eyebrow eyebrow-dark"><span /> {copy.home.aboutEyebrow}</p>
          <h2>{copy.home.aboutTitle}</h2>
          <p>{copy.home.aboutDescription}</p>
          <Link className="text-link" href="/about">{copy.home.ourStory} <ArrowIcon /></Link>
        </Reveal>
        <Link className="instagram-card" href={siteDetails.instagramUrl} target="_blank" rel="noreferrer">
          <Image
            src="/images/shop-front.jpg"
            alt={language === "ar" ? "نكست ليفل لصيانة السيارات وسيارة ديفندر أمام الورشة في الشارقة" : "Next Level Auto Maint and a Defender outside the Sharjah workshop"}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="instagram-card-image"
          />
          <span className="instagram-card-shade" />
          <span className="instagram-card-top">
            <span className="instagram-mark" aria-hidden="true"><FiInstagram /></span>
            <span>{copy.home.followAlong} <ArrowIcon direction="diagonal" /></span>
          </span>
          <span className="instagram-card-bottom">
            <strong>{siteDetails.instagramHandle}</strong>
            <small>{copy.home.followersPosts}</small>
          </span>
        </Link>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-image">
          <Image
            src="/images/shop-front.jpg"
            alt={language === "ar" ? "الواجهة الخارجية لورشة نكست ليفل لصيانة السيارات في الشارقة" : "Next Level Auto Maint workshop exterior in Sharjah"}
            fill
            sizes="(max-width: 760px) 100vw, 55vw"
            className="visit-photo"
          />
          <span className="visit-image-label">{copy.home.industrial} · {copy.home.location}</span>
        </div>
        <Reveal className="visit-copy">
          <p className="eyebrow"><span /> {copy.home.visitEyebrow}</p>
          <h2>{copy.home.visitTitle}</h2>
          <p className="visit-address">{copy.home.address}</p>
          <div className="visit-actions">
            <a className="button button-light" href={siteDetails.mapUrl} target="_blank" rel="noreferrer">
              {copy.home.directionsButton} <ArrowIcon direction="diagonal" />
            </a>
            <Link className="visit-phone" href="/contact">
              <span className="phone-icon" aria-hidden="true"><FiPhone /></span>
              <span><small>{copy.home.contactTeam}</small><strong>{copy.home.getInTouch}</strong></span>
            </Link>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}
