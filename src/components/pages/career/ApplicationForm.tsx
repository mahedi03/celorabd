"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { CheckCircle2, Upload } from "lucide-react";
import { SITE_INFO } from "@/lib/site-data";
import { MAX_CV_INLINE_BYTES, saveCareerApplication } from "@/lib/firebase";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

interface FormErrors {
  name?: string;
  email?: string;
  position?: string;
  cv?: string;
}

export default function ApplicationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedToCloud, setSavedToCloud] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!position.trim()) {
      nextErrors.position = "Please specify the position you are applying for.";
    }
    if (!cvFile) {
      nextErrors.cv = "Please attach your CV (PDF, DOC, or DOCX).";
    } else if (cvFile.size > MAX_CV_INLINE_BYTES) {
      nextErrors.cv = "CV file size must be 500 KB or smaller.";
    }
    return nextErrors;
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCvFile(file);
    if (file) {
      setErrors((prev) => ({ ...prev, cv: undefined }));
    }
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

    let cvDataUrl: string | undefined;
    if (cvFile && cvFile.size <= MAX_CV_INLINE_BYTES) {
      cvDataUrl = await new Promise<string | undefined>((resolve) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(typeof reader.result === "string" ? reader.result : undefined);
        reader.onerror = () => resolve(undefined);
        reader.readAsDataURL(cvFile);
      });
    }

    const res = await saveCareerApplication({
      name: name.trim(),
      email: email.trim(),
      position: position.trim(),
      cvFileName: cvFile?.name || "CV",
      cvFileSize: cvFile ? `${(cvFile.size / 1024).toFixed(1)} KB` : "",
      cvMimeType: cvFile?.type || "application/pdf",
      cvDataUrl,
    });

    setSubmitting(false);
    setSavedToCloud(res.success);
    setSubmitted(true);
  }

  return (
    <section
      id="apply"
      className="border-t border-hairline bg-surface-light py-[72px] md:py-[112px]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="APPLICATION FORM"
              heading="Fill up the form to apply."
              description="Submit your details and CV for current or upcoming roles across Celero Group."
              theme="light"
            />
            <div className="mt-8 rounded-[6px] border border-hairline bg-canvas p-6">
              <p className="type-mono-eyebrow text-ink-muted">DIRECT HR CONTACT</p>
              <p className="type-body-sm mt-3 text-ink-soft">
                You may also send your CV directly to our corporate office via
                email with your target position in the subject line.
              </p>
              <a
                href={`mailto:${SITE_INFO.email}?subject=Career%20Application%20%E2%80%94%20Celero%20Group`}
                className="type-body-md mt-4 inline-block text-ink mint-underline"
              >
                {SITE_INFO.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-hairline bg-canvas p-6 md:p-8">
              {submitted ? (
                <div role="status" className="space-y-4 py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] bg-surface-light text-ink">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="type-display-md !text-[24px] text-ink">
                    {savedToCloud
                      ? "Application received."
                      : "Application details validated."}
                  </h3>
                  <p className="type-body-sm text-ink-soft">
                    Thank you, <strong className="text-ink">{name}</strong>. Your
                    application for{" "}
                    <strong className="text-ink">{position}</strong> (CV:{" "}
                    <strong className="text-ink">{cvFile?.name}</strong>){" "}
                    {savedToCloud
                      ? "has been submitted securely to our HR team."
                      : `has been validated. You may also email your CV directly to ${SITE_INFO.email}.`}
                  </p>
                  <div className="pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setPosition("");
                        setCvFile(null);
                      }}
                    >
                      Submit another application
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="career-name"
                        className="type-mono-eyebrow block text-ink"
                      >
                        Your Name *
                      </label>
                      <input
                        id="career-name"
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
                        <p className="mt-1.5 text-sm text-red-700">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="career-email"
                        className="type-mono-eyebrow block text-ink"
                      >
                        Your Email *
                      </label>
                      <input
                        id="career-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 h-12 w-full rounded-[6px] border border-hairline bg-canvas px-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-sm text-red-700">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="career-position"
                      className="type-mono-eyebrow block text-ink"
                    >
                      Position Name *
                    </label>
                    <input
                      id="career-position"
                      name="position"
                      type="text"
                      required
                      value={position}
                      onChange={(e) => {
                        setPosition(e.target.value);
                        setErrors((p) => ({ ...p, position: undefined }));
                      }}
                      placeholder="e.g. Territory Sales Officer, Business Analyst, Operations Executive"
                      aria-invalid={Boolean(errors.position)}
                      className="mt-2 h-12 w-full rounded-[6px] border border-hairline bg-canvas px-4 text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
                    />
                    {errors.position ? (
                      <p className="mt-1.5 text-sm text-red-700">
                        {errors.position}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="career-cv"
                      className="type-mono-eyebrow block text-ink"
                    >
                      Upload CV (PDF, DOC, DOCX · Max 500 KB) *
                    </label>
                    <label
                      htmlFor="career-cv"
                      className="mt-2 flex cursor-pointer items-center justify-between gap-4 rounded-[6px] border border-dashed border-hairline bg-surface-light px-4 py-4 transition-colors hover:border-ink"
                    >
                      <span className="flex items-center gap-3 text-sm text-ink-soft">
                        <Upload className="h-4 w-4 text-ink" aria-hidden="true" />
                        <span>
                          {cvFile
                            ? cvFile.name
                            : "Choose a file from your device"}
                        </span>
                      </span>
                      <span className="type-mono-eyebrow text-ink">BROWSE</span>
                      <input
                        id="career-cv"
                        name="cv"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                    {errors.cv ? (
                      <p className="mt-1.5 text-sm text-red-700">{errors.cv}</p>
                    ) : null}
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" disabled={submitting}>
                      {submitting ? "Submitting..." : "Submit Application"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
