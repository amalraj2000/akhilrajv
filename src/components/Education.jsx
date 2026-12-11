import { GraduationCap } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { education, languages } from '../data/content'

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHead eyebrow="05 — Education" title="Always learning the craft." />
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 100} className="rounded-3xl border border-ink/15 p-8 transition-colors hover:border-moss">
            <div className="flex items-center justify-between">
              <GraduationCap className="text-moss" strokeWidth={1.5} aria-hidden="true" />
              {e.current && <span className="rounded-full bg-moss px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-paper">Pursuing</span>}
            </div>
            <h3 className="mt-8 font-display text-3xl leading-tight md:text-4xl">{e.degree}</h3>
            <p className="mt-4 text-lg">{e.school}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">{e.dates}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 flex flex-col gap-6 border-t border-ink/15 pt-10 md:flex-row md:items-center md:gap-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-moss">Languages</h3>
        <ul className="grid flex-1 gap-4 sm:grid-cols-3">
          {languages.map(([l, lvl]) => (
            <li key={l}><span className="font-display text-3xl">{l}</span><span className="block text-sm text-muted">{lvl}</span></li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
