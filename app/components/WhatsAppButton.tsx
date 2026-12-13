"use client";

import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppUrl } from "../lib/site";
import { useLanguage } from "../lib/language";
import ArrowIcon from "./ArrowIcon";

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
        <FaWhatsapp />
      </span>
      <span className="whatsapp-copy">
        <strong>{copy.whatsapp.title}</strong>
        <small>{copy.whatsapp.subtitle}</small>
      </span>
      <span className="whatsapp-arrow" aria-hidden="true">
        <ArrowIcon direction="diagonal" />
      </span>
    </a>
  );
}
