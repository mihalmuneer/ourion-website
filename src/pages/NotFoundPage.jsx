import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import SEO from "../components/ui/SEO";
import { pageMeta } from "../data/seo";

export default function NotFoundPage() {
  const meta = pageMeta.notFound;

  return (
    <>
      <SEO {...meta} />
      <section className="hero-grid relative flex min-h-[70vh] items-center pt-[5.5rem] pb-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 left-1/2 h-[420px] w-full max-w-[900px] -translate-x-1/2 rounded-full bg-ourion-blue/10 blur-[120px]" />
        </div>
        <div className="relative mx-auto w-full max-w-3xl px-5 text-center lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-ourion-blue-bright">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ourion-white sm:text-4xl lg:text-5xl">
            This page is not on the map.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ourion-silver sm:text-lg">
            The link may be outdated, or the page may have moved. Let’s get you
            back to something useful.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button to="/" size="lg" className="w-full sm:w-auto">
              Back to Home
            </Button>
            <Button
              to="/solutions"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore Solutions
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Contact
            </Button>
          </div>
          <p className="mt-8 text-sm text-ourion-silver-dim">
            Or go to{" "}
            <Link
              to="/projects"
              className="text-ourion-blue-bright underline-offset-2 hover:underline"
            >
              Selected Work
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
