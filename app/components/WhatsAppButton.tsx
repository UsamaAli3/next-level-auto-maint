"use client";

import { getWhatsAppUrl } from "../lib/site";
import { useLanguage } from "../lib/language";

export default function WhatsAppButton() {
  const { language, copy } = useLanguage();
  const message =
    language === "ar"
      ? "مرحباً، أود الاستفسار عن خدماتكم."
      : "Hello, I would like to enquire about your services.";

  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      aria-label={copy.whatsapp.label}
    >
      <span className="whatsapp-icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M26.5 5.5a14.8 14.8 0 0 0-23.2 18L1.8 30l6.7-1.8a14.8 14.8 0 0 0 7.1 1.8h.1a14.8 14.8 0 0 0 10.8-24.5Z" />
          <path d="M11.5 8.8c-.4-.8-.8-.8-1.1-.8h-1c-.4 0-.8.1-1.2.6-.4.4-1.5 1.5-1.5 3.6s1.5 4.2 1.7 4.5c.2.3 3.1 4.9 7.6 6.6 3.8 1.5 4.6 1.2 5.4 1.1.8-.1 2.7-1.1 3.1-2.1.4-1 .4-1.9.3-2.1-.1-.2-.4-.3-.9-.5-.5-.2-2.7-1.3-3.2-1.5-.4-.1-.7-.2-1 .3-.3.5-1.2 1.5-1.4 1.8-.3.3-.5.4-1 .1-.5-.2-2-.7-3.7-2.2-1.4-1.2-2.2-2.7-2.5-3.2-.3-.5 0-.7.2-.9l.7-.8c.2-.3.3-.5.4-.8.1-.3.1-.6 0-.8l-1.4-3.1Z" />
        </svg>
      </span>
      <span className="whatsapp-copy">
        <strong>{copy.whatsapp.title}</strong>
        <small>{copy.whatsapp.subtitle}</small>
      </span>
      <span className="whatsapp-arrow" aria-hidden="true">↗</span>
    </a>
  );
}
