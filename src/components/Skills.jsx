import { Icon, Reveal, SectionHead, spotlight } from './ui'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHead eyebrow="03 — Skills" title="Tools and techniques I rely on." />
      <div className="grid gap-5 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.title} onMouseMove={spotlight} delay={i * 100} className="spot group rounded-3xl border border-ink/15 bg-sand/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-moss hover:bg-sand md:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-colors group-hover:bg-moss"><Icon name={g.icon} size={22} /></span>
            <h3 className="mt-6 font-display text-3xl leading-tight">{g.title}</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {g.items.map((s) => <li key={s} className="rounded-full border border-ink/20 bg-paper px-3.5 py-1.5 text-sm transition-colors hover:border-moss hover:text-moss">{s}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
