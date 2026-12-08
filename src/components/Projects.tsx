import { projects } from "../data"

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="text-3xl font-bold">Projects</h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-emerald-500/50"
          >
            {project.image && (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="mb-4 aspect-video w-full rounded-lg object-cover object-center"
              />
            )}

            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 flex-1 text-slate-300">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-4 text-sm font-medium">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  Live demo ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-white"
                >
                  Source code ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}