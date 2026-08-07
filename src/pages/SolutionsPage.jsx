import Button from "../components/ui/Button";
import CardGrid from "../components/ui/CardGrid";
import CTASection from "../components/ui/CTASection";
import PageHero from "../components/ui/PageHero";
import ProcessCard from "../components/ui/ProcessCard";
import ServiceCard from "../components/ui/ServiceCard";
import SEO from "../components/ui/SEO";
import {
  PRIMARY_CTA_LABEL,
  WHATSAPP_LINK,
} from "../data/content";
import { processSteps } from "../data/process";
import { services } from "../data/services";
import { pageMeta } from "../data/seo";

export default function SolutionsPage() {
  const meta = pageMeta.solutions;

  return (
    <>
      <SEO {...meta} />
      <PageHero
        label="Solutions"
        title="Business solutions built around how you actually work."
        description="We connect workflows, operations, customer management, finance and reporting so your team can work with less friction and greater visibility."
        primaryCta={PRIMARY_CTA_LABEL}
        primaryHref={WHATSAPP_LINK}
        secondaryCta="Tell us where you get stuck"
        secondaryTo="/contact"
        align="left"
      />

      <section className="py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ourion-blue-bright">
            Solution areas
          </p>
          <h2 className="mt-3 text-2xl font-bold text-ourion-white sm:text-3xl lg:text-4xl">
            Practical systems for real operations
          </h2>
          <p className="mt-4 max-w-2xl text-base text-ourion-silver sm:text-lg">
            Each engagement starts from the business problem—not a technology
            checklist.
          </p>
          <CardGrid columns={1} className="mt-12 lg:gap-8">
            {services.map((service, i) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={i}
                detailed
              />
            ))}
          </CardGrid>
        </div>
      </section>

      <section
        id="process"
        className="scroll-mt-24 border-t border-ourion-border bg-ourion-light py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ourion-blue">
            Our process
          </p>
          <h2 className="mt-3 text-2xl font-bold text-ourion-ink sm:text-3xl lg:text-4xl">
            Review → Build → Improve
          </h2>
          <p className="mt-4 max-w-2xl text-base text-ourion-ink-muted sm:text-lg">
            A clear path from understanding your workflows to building systems
            that keep improving as you grow.
          </p>
          <CardGrid columns={3} className="mt-12">
            {processSteps.map((step, i) => (
              <ProcessCard key={step.title} {...step} index={i} theme="light" />
            ))}
          </CardGrid>
          <div className="mt-10">
            <Button to="/contact" size="md">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us where your business gets stuck."
        description="Share the friction, tools and outcomes you care about. We will help identify the clearest next step."
        primaryCta={PRIMARY_CTA_LABEL}
        primaryTo="/contact"
        secondaryCta="View selected work"
        secondaryTo="/projects"
      />
    </>
  );
}
