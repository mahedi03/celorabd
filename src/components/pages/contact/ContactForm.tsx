"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/lib/site-data";
import { saveContactMessage } from "@/lib/firebase";
import MonoEyebrow from "@/components/ui/MonoEyebrow";
import Button from "@/components/ui/Button";

interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedToCloud, setSavedToCloud] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(): ContactFormErrors {
    const next: ContactFormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim()) next.phone = "Please enter your phone number.";
    if (!subject.trim()) next.subject = "Please enter a subject.";
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const res = await saveContactMessage({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setSubmitting(false);
    setSavedToCloud(res.success);
    setSubmitted(true);
  }

  if (submitted) {
    const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
    )}`;

    return (
      <div
        role="status"
        className="rounded-[6px] border border-hairline bg-surface-light p-6 md:p-8 space-y-4"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] bg-canvas text-ink">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="type-display-md !text-[24px] text-ink">
          {savedToCloud ? "Message received." : "Message validated."}
        </h3>
        <p className="type-body-sm text-ink-soft">
          Thank you, <strong className="text-ink">{name}</strong>.{" "}
          {savedToCloud
            ? "Your inquiry has been saved securely and our team will respond shortly."
            : `Your inquiry has been validated. You can also send it directly via your email client to ${SITE_INFO.email}.`}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href={mailtoHref} variant="primary">
            Open in Email Client
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setSubject("");
              setMessage("");
            }}
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[6px] border border-hairline bg-surface-light p-6 md:p-8">
      <MonoEyebrow theme="light" className="mb-3">
        SEND A MESSAGE
      </MonoEyebrow>
      <h2 className="type-display-md !text-[24px] text-ink">
        Write to our team.
      </h2>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="type-mono-eyebrow block text-ink"
            >
              Your Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((p) => ({ ...p, name: undefined }));
              }}
              placeholder="Full name"
              aria-invalid={Boolean(errors.name)}
              className="mt-2 h-12 w-full rounded-[6px] border border-hairline bg-canvas px-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
            />
            {errors.name ? (
              <p className="mt-1.5 text-sm text-red-700">{errors.name}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="type-mono-eyebrow block text-ink"
            >
              Your Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              className="mt-2 h-12 w-full rounded-[6px] border border-hairline bg-canvas px-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1.5 text-sm text-red-700">{errors.email}</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="type-mono-eyebrow block text-ink"
            >
              Phone Number *
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((p) => ({ ...p, phone: undefined }));
              }}
              placeholder="+880 1XXX-XXXXXX"
              aria-invalid={Boolean(errors.phone)}
              className="mt-2 h-12 w-full rounded-[6px] border border-hairline bg-canvas px-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
            />
            {errors.phone ? (
              <p className="mt-1.5 text-sm text-red-700">{errors.phone}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="type-mono-eyebrow block text-ink"
            >
              Subject *
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setErrors((p) => ({ ...p, subject: undefined }));
              }}
              placeholder="Partnership, distribution, or general inquiry"
              aria-invalid={Boolean(errors.subject)}
              className="mt-2 h-12 w-full rounded-[6px] border border-hairline bg-canvas px-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
            />
            {errors.subject ? (
              <p className="mt-1.5 text-sm text-red-700">{errors.subject}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="type-mono-eyebrow block text-ink"
          >
            Your Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setErrors((p) => ({ ...p, message: undefined }));
            }}
            placeholder="Tell us how Celero Group can help your organization..."
            aria-invalid={Boolean(errors.message)}
            className="mt-2 w-full rounded-[6px] border border-hairline bg-canvas p-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
          />
          {errors.message ? (
            <p className="mt-1.5 text-sm text-red-700">{errors.message}</p>
          ) : null}
        </div>

        <div className="pt-1">
          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </Button>
        </div>
      </form>
    </div>
  );
}
