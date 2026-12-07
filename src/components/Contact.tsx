import { profile } from "../data"

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="text-3xl font-bold">Get in touch</h2>
      <p className="mt-4 max-w-xl text-slate-300">
        I'm open to game developer roles. The best way to reach me is by email,
        and I'm happy to share more about any project.
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
      >
        {profile.email}
      </a>

      <div className="mt-6 flex gap-6 text-slate-400">
        <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">
          GitHub ↗
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
          LinkedIn ↗
        </a>
      </div>

      <footer className="mt-24 border-t border-slate-800 pt-6 text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  )
}