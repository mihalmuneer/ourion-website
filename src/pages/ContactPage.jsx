import { useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Mail } from "lucide-react";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import SEO from "../components/ui/SEO";
import {
  CONTACT_EMAIL,
  PRIMARY_CTA_LABEL,
  WHATSAPP_LINK,
  WHATSAPP_LINK_PROPS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_SUBMIT_URL,
  WEB3FORMS_SUBJECT,
} from "../data/content";
import { pageMeta } from "../data/seo";

const emptyForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  slowdown: "",
  improve: "",
  botcheck: "",
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function ContactPage() {
  const meta = pageMeta.contact;
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const submittingRef = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Please enter your name.";
    if (!form.email.trim()) {
      errors.email = "Please enter your work email.";
    } else if (!isValidEmail(form.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!form.slowdown.trim()) {
      errors.slowdown = "Please describe what is slowing the business down.";
    }
    if (!form.improve.trim()) {
      errors.improve = "Please describe what you would like to improve.";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || status === "submitting") return;

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setErrorMessage("Please correct the highlighted fields and try again.");
      return;
    }

    // Honeypot — bots often fill hidden fields
    if (form.botcheck) {
      setStatus("success");
      setForm(emptyForm);
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setErrorMessage("");

    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_ACCESS_KEY);
    payload.append("subject", WEB3FORMS_SUBJECT);
    payload.append("from_name", "Ourion Website");
    payload.append("name", form.name.trim());
    payload.append("company", form.company.trim());
    payload.append("email", form.email.trim());
    payload.append("phone", form.phone.trim());
    payload.append(
      "message",
      [
        `What is currently slowing the business down?\n${form.slowdown.trim()}`,
        "",
        `What would you like to improve?\n${form.improve.trim()}`,
      ].join("\n")
    );
    payload.append("botcheck", form.botcheck);

    try {
      const response = await fetch(WEB3FORMS_SUBMIT_URL, {
        method: "POST",
        body: payload,
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setForm(emptyForm);
        setStatus("success");
        return;
      }

      setStatus("error");
      setErrorMessage(
        data.message || "We could not send your enquiry. Please try again."
      );
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please email us or use WhatsApp instead."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const inputClass =
    "w-full rounded-lg border border-ourion-light-border bg-white px-4 py-3 text-base text-ourion-ink placeholder:text-ourion-ink-soft focus:border-ourion-blue focus:outline-none focus:ring-2 focus:ring-ourion-blue/20 disabled:opacity-60";
  const errorInputClass = "border-red-400 focus:border-red-500 focus:ring-red-200";

  return (
    <>
      <SEO {...meta} />
      <PageHero
        label="Contact"
        title="Let’s find the friction in your business."
        description="Tell us what is slowing your team down, which tools you currently use and what you want to improve. We’ll help identify the clearest next step."
        primaryCta={PRIMARY_CTA_LABEL}
        primaryHref={WHATSAPP_LINK}
        secondaryCta="Email Ourion"
        secondaryHref={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Workflow Review enquiry")}`}
        align="left"
      />

      <section className="border-t border-ourion-border bg-ourion-light py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-ourion-ink sm:text-2xl">
                Get in touch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
                Send an enquiry below, email us directly, or message on WhatsApp.
                We typically respond within one to two business days.
              </p>

              <ul className="mt-8 space-y-4">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex min-h-[44px] items-center gap-3 text-ourion-ink transition-colors hover:text-ourion-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ourion-blue"
                  >
                    <Mail size={20} className="shrink-0 text-ourion-blue" aria-hidden />
                    <span className="text-sm font-medium sm:text-base">
                      {CONTACT_EMAIL}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    {...WHATSAPP_LINK_PROPS}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-lg border border-emerald-600/30 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:w-auto sm:justify-start sm:text-base"
                  >
                    <MessageCircle size={20} aria-hidden />
                    WhatsApp Ourion
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              {status === "success" ? (
                <div
                  className="rounded-2xl border border-ourion-blue/25 bg-white p-8 text-center shadow-sm sm:p-12"
                  role="status"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ourion-blue/10 text-ourion-blue">
                    <CheckCircle2 size={32} strokeWidth={1.75} aria-hidden />
                  </div>
                  <p className="mt-6 text-lg font-semibold leading-relaxed text-ourion-ink sm:text-xl">
                    Thank you. Ourion has received your enquiry and will get back
                    to you soon.
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-8 w-full sm:w-auto"
                    onClick={() => {
                      setStatus("idle");
                      setErrorMessage("");
                      setFieldErrors({});
                    }}
                  >
                    Send another enquiry
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="relative rounded-2xl border border-ourion-light-border bg-ourion-light-card p-6 shadow-sm sm:p-8"
                >
                  <h2 className="text-lg font-bold text-ourion-ink">
                    Enquiry form
                  </h2>

                  {status === "error" && errorMessage && (
                    <p
                      className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      role="alert"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {/* Honeypot */}
                  <div
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="botcheck">Leave blank</label>
                    <input
                      id="botcheck"
                      name="botcheck"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.botcheck}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-semibold text-ourion-ink"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        disabled={status === "submitting"}
                        value={form.name}
                        onChange={handleChange}
                        className={`${inputClass} ${fieldErrors.name ? errorInputClass : ""}`}
                        autoComplete="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                      />
                      {fieldErrors.name && (
                        <p id="name-error" className="mt-1.5 text-sm text-red-700">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="mb-1.5 block text-sm font-semibold text-ourion-ink"
                      >
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        disabled={status === "submitting"}
                        value={form.company}
                        onChange={handleChange}
                        className={inputClass}
                        autoComplete="organization"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-semibold text-ourion-ink"
                      >
                        Work email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        disabled={status === "submitting"}
                        value={form.email}
                        onChange={handleChange}
                        className={`${inputClass} ${fieldErrors.email ? errorInputClass : ""}`}
                        autoComplete="email"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "email-error" : undefined}
                      />
                      {fieldErrors.email && (
                        <p id="email-error" className="mt-1.5 text-sm text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-semibold text-ourion-ink"
                      >
                        Phone or WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        disabled={status === "submitting"}
                        value={form.phone}
                        onChange={handleChange}
                        className={inputClass}
                        autoComplete="tel"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="slowdown"
                        className="mb-1.5 block text-sm font-semibold text-ourion-ink"
                      >
                        What is currently slowing your business down?
                      </label>
                      <textarea
                        id="slowdown"
                        name="slowdown"
                        required
                        rows={4}
                        disabled={status === "submitting"}
                        value={form.slowdown}
                        onChange={handleChange}
                        className={`${inputClass} min-h-[100px] resize-y ${fieldErrors.slowdown ? errorInputClass : ""}`}
                        aria-invalid={Boolean(fieldErrors.slowdown)}
                        aria-describedby={
                          fieldErrors.slowdown ? "slowdown-error" : undefined
                        }
                      />
                      {fieldErrors.slowdown && (
                        <p
                          id="slowdown-error"
                          className="mt-1.5 text-sm text-red-700"
                        >
                          {fieldErrors.slowdown}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="improve"
                        className="mb-1.5 block text-sm font-semibold text-ourion-ink"
                      >
                        What would you like to improve?
                      </label>
                      <textarea
                        id="improve"
                        name="improve"
                        required
                        rows={4}
                        disabled={status === "submitting"}
                        value={form.improve}
                        onChange={handleChange}
                        className={`${inputClass} min-h-[100px] resize-y ${fieldErrors.improve ? errorInputClass : ""}`}
                        aria-invalid={Boolean(fieldErrors.improve)}
                        aria-describedby={
                          fieldErrors.improve ? "improve-error" : undefined
                        }
                      />
                      {fieldErrors.improve && (
                        <p
                          id="improve-error"
                          className="mt-1.5 text-sm text-red-700"
                        >
                          {fieldErrors.improve}
                        </p>
                      )}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="mt-8 w-full sm:w-auto"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Sending…" : "Submit enquiry"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
