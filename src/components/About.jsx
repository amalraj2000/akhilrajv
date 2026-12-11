import { Icon, Reveal, SectionHead, spotlight } from './ui'
import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHead eyebrow="01 — About" title={about.heading} />
      <div className="grid gap-14 lg:grid-cols-2">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => <Reveal key={i} as="p" delay={i * 100}>{p}</Reveal>)}
        </div>
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {about.highlights.map((h, i) => (
            <Reveal as="li" key={h.title} onMouseMove={spotlight} delay={i * 80} className="spot group flex items-start gap-5 py-6 transition-colors hover:bg-sand/40 md:px-3">
              <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 text-moss transition-colors group-hover:border-moss group-hover:bg-moss group-hover:text-paper"><Icon name={h.icon} size={20} /></span>
              <div><h3 className="text-xl font-medium">{h.title}</h3><p className="mt-1 text-muted">{h.text}</p></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
