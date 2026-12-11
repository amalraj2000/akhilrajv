import { Reveal, SectionHead, Tilt } from './ui'
import { expertise } from '../data/content'

export default function Expertise() {
  return (
    <section id="expertise" className="bg-sand/50">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <SectionHead eyebrow="04 — Featured expertise" title="Where I add the most value." />
        <div className="grid gap-5 lg:grid-cols-3">
          {expertise.map((e, i) => (
            <Reveal key={e.title} delay={i * 100}><Tilt max={5}><article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-night p-7 text-snow md:min-h-[32rem]">
              <img src={e.img} alt={e.alt} loading="lazy" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-50" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-transparent" />
              <span className="font-mono text-xs text-moss-light">0{i + 1}</span>
              <h3 className="mt-2 font-display text-4xl leading-tight">{e.title}</h3>
              <p className="mt-4 text-snow/85">{e.text}</p>
            </article></Tilt></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
