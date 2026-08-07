import SEO from "../components/ui/SEO";
import { CONTACT_EMAIL } from "../data/content";
import { COMPANY_LEGAL_NAME, SITE_URL } from "../data/brand";
import { pageMeta } from "../data/seo";

const LAST_UPDATED = "7 August 2026";

export default function PrivacyPage() {
  const meta = pageMeta.privacy;

  return (
    <>
      <SEO {...meta} />
      <section className="border-b border-ourion-border pt-[5.5rem] pb-10 sm:pt-28 sm:pb-12">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ourion-blue-bright">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ourion-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-ourion-silver-dim">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      <section className="bg-ourion-light py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-5 text-ourion-ink lg:px-8">
          <div>
            <h2 className="text-xl font-bold">Who we are</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              This website is operated by {COMPANY_LEGAL_NAME} (“Ourion”, “we”,
              “us”). It is a public marketing site for Ourion’s business
              solutions services. Site URL:{" "}
              <a
                href={SITE_URL}
                className="text-ourion-blue underline-offset-2 hover:underline"
              >
                {SITE_URL}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Information submitted through the website
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              If you use the contact form, or email or message us, you may
              provide details such as your name, company, work email, phone or
              WhatsApp number, and a description of your enquiry. We only collect
              what you choose to send.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">How enquiry information is used</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              We use enquiry information to respond to you, understand your
              request, and follow up about Ourion services. We do not sell your
              personal information.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">Service providers and hosting</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              This website is hosted by Vercel. Contact form submissions are
              processed by Web3Forms so we can receive enquiries by email. Those
              providers process data only as needed to deliver their services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">Retention</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              We keep enquiry correspondence for as long as needed to handle
              your request and maintain ordinary business records, then delete or
              archive it when it is no longer required.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">Cookies and analytics</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              This marketing site does not currently use analytics cookies or
              advertising trackers. The hosting platform may process standard
              technical logs (such as IP address and request metadata) needed to
              operate and secure the website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">Your rights</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              Depending on applicable law, you may ask us to access, correct or
              delete personal information you have sent us, or raise a concern
              about how it is handled. To make a request, contact us using the
              details below.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-ourion-ink-muted sm:text-base">
              For privacy questions or requests, email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-ourion-blue underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
