import { profile } from "../data"

export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
        {profile.title}
      </p>

      <h1 className="mt-4 text-5xl font-bold sm:text-7xl">{profile.name}</h1>

      <p className="mt-4 text-lg text-slate-400">{profile.tagline}</p>

      <p className="mt-6 max-w-2xl text-slate-300">{profile.summary}</p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href={profile.resume}
          download
          className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Download Resume
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-700 px-6 py-3 hover:border-slate-500"
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-700 px-6 py-3 hover:border-slate-500"
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}