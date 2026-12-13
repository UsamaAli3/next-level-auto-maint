"use client";

import { motion } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

export default function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  function updateSpotlight(event: PointerEvent<HTMLElement>) {
    const card = cardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
    card.style.setProperty("--spotlight-opacity", "1");
  }

  function hideSpotlight() {
    cardRef.current?.style.setProperty("--spotlight-opacity", "0");
  }

  return (
    <motion.article
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onPointerMove={updateSpotlight}
      onPointerLeave={hideSpotlight}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="spotlight-card-glow" aria-hidden="true" />
      {children}
    </motion.article>
  );
}
