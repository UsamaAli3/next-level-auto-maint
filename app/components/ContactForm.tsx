"use client";

import { useState, type FormEvent } from "react";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { useLanguage } from "../lib/language";
import ArrowIcon from "./ArrowIcon";

type FormStatus = "idle" | "sending" | "success" | "error";

const serviceValues = [
  "Detailing & polishing",
  "Paint protection film (PPF)",
  "Ceramic coating",
  "Window tinting",
  "Body kits",
  "Accessories",
  "Other enquiry",
];

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [notice, setNotice] = useState("");
  const { copy } = useLanguage();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setNotice("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setStatus("error");
        const errorMessage =
          response.status === 400
            ? copy.form.invalidDetails
            : response.status === 503
              ? copy.form.unavailable
              : copy.form.error;
        setNotice(errorMessage);
        return;
      }

      form.reset();
      setStatus("success");
      setNotice(copy.form.success);
    } catch {
      setStatus("error");
      setNotice(copy.form.error);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>{copy.form.name}</span>
          <Input name="name" type="text" autoComplete="name" maxLength={100} required />
        </label>
        <label className="form-field">
          <span>{copy.form.email}</span>
          <Input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <label className="form-field">
          <span>{copy.form.phone}</span>
          <Input name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </label>
        <label className="form-field">
          <span>{copy.form.service}</span>
          <Select name="service" defaultValue="">
            <option value="">{copy.form.choose}</option>
            {copy.form.serviceOptions.map((option, index) => (
              <option value={serviceValues[index]} key={serviceValues[index]}>
                {option}
              </option>
            ))}
          </Select>
        </label>
        <label className="form-field form-field-wide">
          <span>{copy.form.message}</span>
          <Textarea name="message" rows={5} maxLength={2000} required />
        </label>
        <label className="form-honeypot" aria-hidden="true">
          Leave this field empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-submit-row">
        <button className="button button-accent" type="submit" disabled={status === "sending"}>
          {status === "sending" ? copy.form.sending : copy.form.submit}
          <ArrowIcon direction="diagonal" />
        </button>
        <p className={`form-notice form-notice-${status}`} role="status" aria-live="polite">
          {notice}
        </p>
      </div>
      <p className="form-privacy">{copy.form.privacy}</p>
    </form>
  );
}
