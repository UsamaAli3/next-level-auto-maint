"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiInstagram } from "react-icons/fi";
import SiteHeader from "./SiteHeader";
import BlurText from "./BlurText";
import ArrowIcon from "./ArrowIcon";
import { getWhatsAppUrl, siteDetails } from "../lib/site";
import { useLanguage } from "../lib/language";

type ScrollVideoProps = {
  src: string;
  mobileSrc?: string;
  label: string;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const VIDEO_FRAME_RATE = 24;

export default function ScrollVideo({ src, mobileSrc, label }: ScrollVideoProps) {
  const { language, copy } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const midpointCopyRef = useRef<HTMLDivElement>(null);
  const endingCopyRef = useRef<HTMLDivElement>(null);
  const desiredTimeRef = useRef(0);
  const seekFrameRef = useRef<number | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;

    if (!section || !stage || !video) return;

    gsap.registerPlugin(ScrollTrigger);
    let context: gsap.Context | undefined;

    const updatePanel = (
      element: HTMLDivElement | null,
      opacity: number,
    ) => {
      if (!element) return;
      element.style.opacity = String(opacity);
      element.style.visibility = opacity > 0.01 ? "visible" : "hidden";
      element.style.transform = `translate3d(0, ${16 * (1 - opacity)}px, 0)`;
    };

    const updateOverlay = (scrollProgress?: number) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const progress = clamp(
        scrollProgress ?? video.currentTime / video.duration,
      );
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      if (heroCopyRef.current) {
        const introFadeRate = window.matchMedia("(max-width: 760px)").matches
          ? 2.8
          : 1.7;
        heroCopyRef.current.style.opacity = String(
          1 - clamp(progress * introFadeRate),
        );
      }
      const midpointOpacity =
        progress < 0.46
          ? clamp((progress - 0.32) / 0.14)
          : clamp((0.68 - progress) / 0.22);
      const endingOpacity = clamp((progress - 0.72) / 0.12);
      updatePanel(midpointCopyRef.current, midpointOpacity);
      updatePanel(endingCopyRef.current, endingOpacity);
    };

    const seekToLatestTime = () => {
      seekFrameRef.current = null;
      const targetTime = Math.min(
        video.duration,
        Math.round(desiredTimeRef.current * VIDEO_FRAME_RATE) / VIDEO_FRAME_RATE,
      );
      if (
        video.seeking ||
        video.readyState < HTMLMediaElement.HAVE_METADATA ||
        Math.abs(video.currentTime - targetTime) < 0.5 / VIDEO_FRAME_RATE
      ) {
        return;
      }
      video.currentTime = targetTime;
    };

    const requestSeek = () => {
      if (seekFrameRef.current === null) {
        seekFrameRef.current = window.requestAnimationFrame(seekToLatestTime);
      }
    };

    const onSeeked = () => {
      updateOverlay();
      requestSeek();
    };

    const initializeScrollAnimation = () => {
      if (
        !context &&
        video.readyState >= HTMLMediaElement.HAVE_METADATA &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        video.pause();
        updateOverlay(0);
        const isMobile = window.matchMedia("(max-width: 760px)").matches;
        context = gsap.context(() => {
          const playhead = { time: 0 };
          gsap.fromTo(
            playhead,
            { time: 0 },
            {
              time: video.duration,
              ease: "none",
              onUpdate: () => {
                desiredTimeRef.current = playhead.time;
                updateOverlay(playhead.time / video.duration);
                requestSeek();
              },
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${window.innerHeight * 5}`,
                pin: stage,
                pinSpacing: true,
                scrub: isMobile ? true : 0.45,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            },
          );
        }, section);
        ScrollTrigger.refresh();
      }
    };

    const onMetadata = () => {
      if (
        video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        video.currentTime = Math.min(0.001, video.duration);
      }
      initializeScrollAnimation();
    };

    const onError = () => setHasError(true);

    video.pause();
    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("error", onError);
    video.addEventListener("seeked", onSeeked);

    const source =
      mobileSrc && window.matchMedia("(max-width: 760px)").matches
        ? mobileSrc
        : src;
    video.src = source;
    video.load();

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) onMetadata();

    return () => {
      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("error", onError);
      video.removeEventListener("seeked", onSeeked);
      if (seekFrameRef.current !== null) {
        window.cancelAnimationFrame(seekFrameRef.current);
        seekFrameRef.current = null;
      }
      context?.revert();
      video.pause();
    };
  }, [mobileSrc, src]);

  return (
    <section
      className="video-sequence"
      id="top"
      ref={sectionRef}
      aria-label={label}
    >
      <div className="video-stage" id="sequence" ref={stageRef}>
        <video
          ref={videoRef}
          className="sequence-video"
          src={src}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        />
        <div className="video-shade" aria-hidden="true" />
        {hasError && (
          <div className="video-status video-error" role="alert">
            {copy.video.error}
          </div>
        )}

        <SiteHeader />

        <div className="sequence-topline">
          <span>{copy.video.location}</span>
          <span>{copy.video.topline}</span>
        </div>
        <div className="hero-copy" ref={heroCopyRef}>
          <p className="eyebrow"><span /> {copy.video.eyebrow}</p>
          <h1>
            <BlurText className="hero-heading-line">{copy.video.titleFirst}</BlurText>
            <BlurText className="hero-heading-line hero-heading-em" delay={0.12}>
              <em>{copy.video.titleSecond}</em>
            </BlurText>
          </h1>
          <p className="hero-description">{copy.video.description}</p>
          <div className="hero-actions">
            <a
              className="button button-accent"
              href={getWhatsAppUrl(
                language === "ar"
                  ? "مرحباً، أود حجز موعد لخدمة سيارتي."
                  : "Hello, I would like to book a service.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              {copy.video.book} <ArrowIcon direction="diagonal" />
            </a>
            <Link className="hero-secondary" href="/services">
              {copy.video.explore} <ArrowIcon direction="down" />
            </Link>
          </div>
        </div>
        <div className="sequence-moment sequence-moment-midpoint" ref={midpointCopyRef} aria-hidden="true">
          <p className="eyebrow"><span /> {copy.video.midpointEyebrow}</p>
          <h2>{copy.video.midpointTitle}</h2>
          <p>{copy.video.midpointDescription}</p>
        </div>
        <div className="sequence-moment sequence-moment-ending" ref={endingCopyRef} aria-hidden="true">
          <p className="eyebrow"><span /> {copy.video.endingEyebrow}</p>
          <h2>{copy.video.endingTitle}</h2>
          <p>{copy.video.endingDescription}</p>
        </div>
        <div className="sequence-footer">
          <a className="hero-social" href={siteDetails.instagramUrl} target="_blank" rel="noreferrer">
            <span className="instagram-mark" aria-hidden="true"><FiInstagram /></span>
            <span><strong>{siteDetails.instagramHandle}</strong><small>{copy.video.follow}</small></span>
          </a>
          <Link className="hero-scroll" href="/services">
            <span className="scroll-indicator" aria-hidden="true">
              <span className="scroll-indicator-fill" ref={progressRef} />
            </span>
            <span>{copy.video.viewServices}</span>
            <ArrowIcon direction="diagonal" className="scroll-arrow" />
          </Link>
          <span className="hero-arabic" dir="rtl" lang="ar">
            {siteDetails.arabicTagline}
          </span>
        </div>
      </div>
    </section>
  );
}
