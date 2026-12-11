import { useState } from 'react'
import { ArrowDownRight, MapPin, PackageCheck, ArrowRight } from 'lucide-react'
import { Button, Counter } from './ui'
import { hero, profile, stats } from '../data/content'

function Portrait() {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div className="grid h-full w-full place-items-center bg-sand font-display text-7xl text-moss" role="img" aria-label="Portrait placeholder for Akhil Raj V">{profile.monogram}</div>
  ) : (
    <img src={profile.portrait} alt={`Portrait of ${profile.name}`} onError={() => setFailed(true)} className="h-full w-full object-cover" />
  )
}

const steps = ['GRN', 'Put-away', 'Cycle count', 'Reconcile', 'Dispatch']

function Visual() {
  return (
    <div className="relative mx-auto w-full max-w-xl pb-10 pr-0 md:pr-6">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink">
        <img src="/images/warehouse-floor.jpg" alt="Overhead view of a warehouse with racked inventory" className="absolute inset-0 h-full w-full object-cover opacity-80" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
        <p className="absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink">Warehouse floor</p>
        {/* workflow path */}
        <svg className="absolute inset-x-0 bottom-24 w-full" viewBox="0 0 400 40" fill="none" aria-hidden="true">
          <path d="M20 20 H380" stroke="#f6f2ea" strokeOpacity=".7" strokeWidth="1.5" className="flow" />
          {[20, 110, 200, 290, 380].map((x) => <circle key={x} cx={x} cy="20" r="5" fill="#8fb59d" stroke="#f6f2ea" strokeWidth="1.5" />)}
        </svg>
        <ol className="absolute inset-x-4 bottom-12 flex justify-between font-mono text-[10px] uppercase tracking-wider text-paper/90">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </div>

      {/* portrait */}
      <div className="floaty absolute -left-2 top-1/4 hidden h-36 w-28 overflow-hidden rounded-2xl border-4 border-paper shadow-xl sm:block md:-left-8 md:h-44 md:w-36">
        <Portrait />
      </div>

      {/* reconciliation card (illustrative, no figures) */}
      <div className="absolute -bottom-0 right-0 w-64 rounded-2xl border border-ink/10 bg-paper p-4 shadow-2xl md:w-72">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Stock reconciliation</p>
          <PackageCheck size={18} className="text-moss" aria-hidden="true" />
        </div>
        {[['System', 'w-full'], ['Physical', 'w-full']].map(([l, w], i) => (
          <div key={l} className="mt-3">
            <div className="mb-1 flex justify-between font-mono text-[10px] uppercase tracking-wider text-muted"><span>{l}</span></div>
            <div className="h-2 rounded-full bg-sand"><div className={`h-2 origin-left rounded-full ${i ? 'bg-moss-light' : 'bg-moss'} ${w}`} style={{ animation: `grow 1.4s ${0.4 + i * 0.3}s cubic-bezier(.2,.7,.2,1) both` }} /></div>
          </div>
        ))}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {['Loss & excess', 'Nil-sale', 'Ageing'].map((t) => <span key={t} className="rounded-full bg-sand px-2.5 py-1 text-[11px]">{t}</span>)}
        </div>
        <p className="mt-3 text-[10px] text-muted">Illustrative graphic — not live data</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss">{hero.eyebrow}</p>
          <h1 className="mt-6 font-display text-[3.4rem] leading-[0.96] tracking-tight sm:text-7xl xl:text-[6.5rem]">
            {hero.headline[0]} <em className="text-moss">{hero.headline[1]}</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#experience" icon="ArrowDownRight">Explore My Experience</Button>
            <Button href="#contact" variant="outline" icon="ArrowRight">Contact Me</Button>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted"><MapPin size={15} className="text-moss" aria-hidden="true" />Based in Calicut, Kerala, India</p>
        </div>
        <Visual />
      </div>

      <div className="border-y border-ink/10 bg-sand/50">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4 md:px-8">
          {stats.map((s) => (
            <div key={s.label} className="md:border-l md:border-ink/15 md:pl-8 first:md:border-0 first:md:pl-0">
              <dd className="font-display text-6xl leading-none"><Counter to={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-3 max-w-[14rem] text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
