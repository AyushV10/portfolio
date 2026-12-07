import { experience } from "../data"

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="text-3xl font-bold">Experience</h2>

      <div className="mt-10 border-l border-slate-700">
        {experience.map((job) => (
          <article key={job.company + job.period} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />

            <p className="text-sm text-slate-400">{job.period}</p>
            <h3 className="mt-1 text-xl font-semibold">
              {job.role} <span className="text-emerald-400">· {job.company}</span>
            </h3>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}