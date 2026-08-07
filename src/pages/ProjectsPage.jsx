import { motion } from "framer-motion";
import {
  BarChart3,
  ChevronRight,
  FileText,
  Package,
  QrCode,
  Globe,
  Warehouse,
} from "lucide-react";
import Button from "../components/ui/Button";
import CardGrid from "../components/ui/CardGrid";
import CTASection from "../components/ui/CTASection";
import PageHero from "../components/ui/PageHero";
import ProjectCard from "../components/ui/ProjectCard";
import LogisticsDashboard from "../components/ui/LogisticsDashboard";
import SEO from "../components/ui/SEO";
import {
  CONTACT_EMAIL,
  LOGISTICS_FEATURES,
  LOGISTICS_WORKFLOW,
  PRIMARY_CTA_LABEL,
  WHATSAPP_LINK,
} from "../data/content";
import { LOGISTICS_BUILD } from "../data/freightos";
import { projects } from "../data/projects";
import { pageMeta } from "../data/seo";

const featureIcons = {
  package: Package,
  file: FileText,
  scan: QrCode,
  portal: Globe,
  warehouse: Warehouse,
  chart: BarChart3,
};

export default function ProjectsPage() {
  const meta = pageMeta.projects;
  const featured = projects[0];
  const remaining = projects.slice(1);

  return (
    <>
      <SEO {...meta} />
      <PageHero
        label="Selected Work"
        title="Selected work, shown honestly."
        description="Scope-based examples of systems Ourion designs and builds. Concept work is labelled as concept. Active work is labelled as in development—not as finished client case studies."
        primaryCta={PRIMARY_CTA_LABEL}
        primaryHref={WHATSAPP_LINK}
        secondaryCta="Discuss a similar problem"
        secondaryTo="/contact"
        align="left"
      />

      <section className="border-b border-ourion-border bg-ourion-light py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ourion-blue">
              Featured concept
            </p>
            <span className="rounded-full bg-ourion-blue/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ourion-blue">
              {LOGISTICS_BUILD.status}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-ourion-ink sm:text-3xl lg:text-4xl">
            {LOGISTICS_BUILD.name}
          </h2>
          <p className="mt-2 text-sm font-semibold text-ourion-blue">
            {LOGISTICS_BUILD.label}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ourion-ink-muted sm:text-lg">
            {LOGISTICS_BUILD.description}
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-ourion-light-border bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-ourion-ink-soft">
                Business challenge
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ourion-ink-muted">
                {featured.challenge}
              </p>
            </div>
            <div className="rounded-xl border border-ourion-light-border bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-ourion-ink-soft">
                Ourion solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ourion-ink-muted">
                {featured.solution}
              </p>
            </div>
            <div className="rounded-xl border border-ourion-light-border bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-ourion-ink-soft">
                Areas connected
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {featured.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-ourion-light-muted px-2.5 py-1 text-xs font-medium text-ourion-ink"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 overflow-hidden rounded-2xl border border-ourion-light-border bg-white p-5 shadow-sm sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-ourion-ink-soft">
              Example workflow
            </p>
            <div className="mt-4 -mx-1 overflow-x-auto pb-1">
              <div className="flex min-w-0 items-center gap-1 sm:min-w-[640px]">
                {LOGISTICS_WORKFLOW.map((step, i) => (
                  <div key={step} className="flex flex-1 items-center">
                    <div
                      className={`flex h-10 min-w-[4.5rem] flex-1 items-center justify-center rounded-lg border px-1 text-center text-[9px] font-bold uppercase leading-tight sm:text-[10px] ${
                        i === 0 || i === LOGISTICS_WORKFLOW.length - 1
                          ? "border-ourion-blue bg-ourion-blue text-white"
                          : "border-ourion-light-border bg-ourion-light text-ourion-ink"
                      }`}
                    >
                      {step}
                    </div>
                    {i < LOGISTICS_WORKFLOW.length - 1 && (
                      <ChevronRight
                        size={14}
                        className="shrink-0 text-ourion-ink-soft"
                        aria-hidden
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <CardGrid columns={3} className="mt-8">
              {LOGISTICS_FEATURES.map((feature) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <article
                    key={feature.title}
                    className="rounded-xl border border-ourion-light-border bg-ourion-light-card p-5"
                  >
                    <Icon
                      size={22}
                      className="text-ourion-blue"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <h3 className="mt-3 text-sm font-bold text-ourion-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ourion-ink-muted sm:text-sm">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </CardGrid>

            <div className="mt-8 min-w-0">
              <LogisticsDashboard />
            </div>

            <p className="mt-6 text-sm text-ourion-ink-muted">
              Concept and system in development—not a completed client
              deployment or product launch.
            </p>
            <Button
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Logistics platform discussion")}`}
              className="mt-6"
            >
              Discuss a similar logistics problem
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ourion-blue-bright">
            More selected work
          </p>
          <h2 className="mt-3 text-2xl font-bold text-ourion-white sm:text-3xl">
            Scope-based examples
          </h2>
          <p className="mt-4 max-w-2xl text-ourion-silver">
            Honest labels by scope and status. No invented results or
            testimonials.
          </p>
          <CardGrid columns={2} className="mt-12">
            {remaining.map((project, i) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={i}
                theme="dark"
                detailed
              />
            ))}
          </CardGrid>
        </div>
      </section>

      <CTASection
        title="Working through a similar problem?"
        description="Tell us what is slowing your team down. We will be direct about what is in scope and what is still in progress."
        primaryCta={PRIMARY_CTA_LABEL}
        primaryHref={WHATSAPP_LINK}
        secondaryCta="Contact Ourion"
        secondaryTo="/contact"
      />
    </>
  );
}
