import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2, MessageCircle, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { resolveSubject } from "../data/portfolio";
import {
  CONTACT_EMAIL,
  WHATSAPP_LINK,
  WHATSAPP_LINK_PROPS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_SUBMIT_URL,
  WEB3FORMS_SUBJECT,
} from "../data/content";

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

// Router changes already trigger renders. On a direct visit the first snapshot
// must match the generic /contact document before applying the query string.
const subscribe = () => () => {};

export default function ContactPage() {
  const { search } = useLocation();
  const query = useSyncExternalStore(subscribe, () => search, () => "");
  const item = resolveSubject(new URLSearchParams(query));
  const subject = item ? item.name + " · " + item.cta : "";
  const whatsApp = subject
    ? WHATSAPP_LINK.split("?")[0] +
      "?text=" +
      encodeURIComponent("Hi Ourion, I’m interested in " + subject)
    : WHATSAPP_LINK;
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const submittingRef = useRef(false);
  const receipt = useRef(null);
  useEffect(() => {
    if (status === "success") receipt.current?.focus();
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status === "error") setStatus("idle");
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
      errors.slowdown = "Please describe your enquiry.";
    }
    if (!form.improve.trim()) {
      errors.improve = "Please describe your preferred outcome.";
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
      document.getElementById(Object.keys(errors)[0])?.focus();
      setErrorMessage("Please correct the highlighted fields and try again.");
      return;
    }

    // Honeypot — bots often fill hidden fields
    if (form.botcheck) {
      setStatus("error");
      setErrorMessage("Please leave the anti-spam field empty.");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setErrorMessage("");

    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_ACCESS_KEY);
    payload.append(
      "subject",
      subject ? WEB3FORMS_SUBJECT + " · " + subject : WEB3FORMS_SUBJECT,
    );
    payload.append("from_name", "Ourion Website");
    payload.append("name", form.name.trim());
    payload.append("company", form.company.trim());
    payload.append("email", form.email.trim());
    payload.append("phone", form.phone.trim());
    payload.append(
      "message",
      [
        `${subject ? "What would you like to discuss?" : "What is currently slowing the business down?"}\n${form.slowdown.trim()}`,
        "",
        `${subject ? "What would a good outcome look like?" : "What would you like to improve?"}\n${form.improve.trim()}`,
      ].join("\n"),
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
        data.message || "We could not send your enquiry. Please try again.",
      );
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please email us or use WhatsApp instead.",
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const inputClass =
    "w-full rounded-sm border border-ourion-light-border bg-white px-4 py-3 text-base text-ourion-ink placeholder:text-ourion-ink-soft focus:border-ourion-blue focus:outline-none focus:ring-2 focus:ring-ourion-blue/20 disabled:opacity-60";
  const errorInputClass =
    "border-red-400 focus:border-red-500 focus:ring-red-200";

  return (
    <section className="wrap contact blockpad">
      <div>
        <div className="eyebrow">Contact Ourion</div>
        <h1>Talk to Ourion.</h1>
        <p className="lead">
          Tell us about your operation, the decisions you’re facing and what
          you’d like to change.
        </p>
        <a
          href={
            "mailto:" +
            CONTACT_EMAIL +
            (subject ? "?subject=" + encodeURIComponent(subject) : "")
          }
        >
          <Mail size={20} />
          {CONTACT_EMAIL}
        </a>
        <a {...WHATSAPP_LINK_PROPS} href={whatsApp}>
          <MessageCircle size={20} />
          WhatsApp Ourion
        </a>
      </div>
      <div>
        {status === "success" ? (
          <div
            className="rounded-2xl border border-ourion-blue/25 bg-white p-8 text-center shadow-sm sm:p-12"
            role="status"
            tabIndex={-1}
            ref={receipt}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ourion-blue/10 text-ourion-blue">
              <CheckCircle2 size={32} strokeWidth={1.75} aria-hidden />
            </div>
            <p className="mt-6 text-lg font-semibold leading-relaxed text-ourion-ink sm:text-xl">
              Thank you. Ourion has received your enquiry and will get back to
              you soon.
            </p>
            <button
              type="button"

              className="action mt-6"
              onClick={() => {
                setStatus("idle");
                setErrorMessage("");
                setFieldErrors({});
              }}
            >
              Send another enquiry
            </button>
          </div>
        ) : (
          <>
            <noscript>
              Use email or WhatsApp to contact us when JavaScript is off.
            </noscript>
            <form
              method="post"
              onSubmit={handleSubmit}
              noValidate
              className="relative"
              aria-busy={status === "submitting"}
            >
              <h2 className="text-lg font-bold text-ourion-ink">
                {subject || "General enquiry"}
              </h2>

              <p className="text-sm mt-3">
                All fields are required except company and phone.
              </p>
              {subject && (
                <Link className="inline-link" to="/contact">
                  Clear subject
                </Link>
              )}
              {status === "error" &&
                Object.values(fieldErrors).some(Boolean) &&
                errorMessage && (
                  <p
                    className="mt-4 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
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
                    aria-describedby={
                      fieldErrors.name ? "name-error" : undefined
                    }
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
                    aria-describedby={
                      fieldErrors.email ? "email-error" : undefined
                    }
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
                    {subject
                      ? "What would you like to discuss?"
                      : "What is currently slowing your business down?"}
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
                    {subject
                      ? "What would a good outcome look like?"
                      : "What would you like to improve?"}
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

              <p className="mt-6 text-sm">
                Web3Forms delivers your enquiry to Ourion by email. Read our{" "}
                <Link className="underline" to="/privacy">
                  privacy policy
                </Link>
                .
              </p>
              {status === "error" &&
                !Object.values(fieldErrors).some(Boolean) && (
                  <p className="mt-3 text-red-800" role="alert">
                    {errorMessage}
                  </p>
                )}
              <button
                type="submit"

                className="action mt-6"
                disabled={status === "submitting"}
              >
                {status === "submitting"
                  ? "Sending…"
                  : status === "error"
                    ? "Retry enquiry"
                    : "Submit enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
