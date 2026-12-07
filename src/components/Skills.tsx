import { skills } from "../data"

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="text-3xl font-bold">Skills</h2>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {skills.map((category) => (
          <div key={category.group}>
            <h3 className="text-sm font-medium uppercase tracking-widest text-emerald-400">
              {category.group}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}