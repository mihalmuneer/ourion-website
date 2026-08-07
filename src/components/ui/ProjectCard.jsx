import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const statusStyles = {
  Concept: "bg-violet-100 text-violet-800",
  "In development": "bg-amber-100 text-amber-800",
};

export default function ProjectCard({
  project,
  index = 0,
  theme = "light",
  detailed = false,
}) {
  const isLight = theme === "light";
  const status = project.status || "In development";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08 }}
      className={`flex flex-col rounded-xl border p-6 ${
        isLight
          ? "border-ourion-light-border bg-ourion-light-card shadow-sm"
          : "border-ourion-border-bright bg-ourion-card"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
            isLight
              ? "bg-ourion-light-muted text-ourion-ink-muted"
              : "bg-ourion-elevated text-ourion-silver-dim"
          }`}
        >
          {project.region}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
            statusStyles[status] || statusStyles["In development"]
          }`}
        >
          {status}
        </span>
      </div>
      <h3
        className={`mt-4 text-xl font-bold ${
          isLight ? "text-ourion-ink" : "text-ourion-white"
        }`}
      >
        {project.name}
      </h3>
      <p
        className={`mt-2 text-sm font-medium ${
          isLight ? "text-ourion-blue" : "text-ourion-blue-bright"
        }`}
      >
        {project.label}
      </p>

      {detailed && project.challenge ? (
        <dl className="mt-5 flex-1 space-y-4">
          <div>
            <dt
              className={`text-xs font-bold uppercase tracking-wide ${
                isLight ? "text-ourion-ink-soft" : "text-ourion-silver-dim"
              }`}
            >
              Business challenge
            </dt>
            <dd
              className={`mt-1.5 text-sm leading-relaxed ${
                isLight ? "text-ourion-ink-muted" : "text-ourion-silver"
              }`}
            >
              {project.challenge}
            </dd>
          </div>
          <div>
            <dt
              className={`text-xs font-bold uppercase tracking-wide ${
                isLight ? "text-ourion-ink-soft" : "text-ourion-silver-dim"
              }`}
            >
              Ourion solution
            </dt>
            <dd
              className={`mt-1.5 text-sm leading-relaxed ${
                isLight ? "text-ourion-ink-muted" : "text-ourion-silver"
              }`}
            >
              {project.solution}
            </dd>
          </div>
          {project.areas?.length > 0 && (
            <div>
              <dt
                className={`text-xs font-bold uppercase tracking-wide ${
                  isLight ? "text-ourion-ink-soft" : "text-ourion-silver-dim"
                }`}
              >
                Areas connected
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.areas.map((area) => (
                  <span
                    key={area}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      isLight
                        ? "bg-ourion-light-muted text-ourion-ink"
                        : "bg-ourion-elevated text-ourion-silver"
                    }`}
                  >
                    {area}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      ) : (
        <p
          className={`mt-4 flex-1 text-sm leading-relaxed ${
            isLight ? "text-ourion-ink-muted" : "text-ourion-silver"
          }`}
        >
          {project.description}
        </p>
      )}

      {detailed && (
        <Link
          to="/contact"
          className={`mt-6 inline-flex min-h-[44px] items-center text-sm font-semibold underline-offset-2 hover:underline ${
            isLight ? "text-ourion-blue" : "text-ourion-blue-bright"
          }`}
        >
          Discuss a similar problem
        </Link>
      )}
    </motion.article>
  );
}
