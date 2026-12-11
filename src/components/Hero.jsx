import { useState } from 'react'
import { ArrowDownRight, MapPin, PackageCheck, ArrowRight } from 'lucide-react'
import { Button, Counter, Tilt } from './ui'
import { hero, profile, stats } from '../data/content'

function Portrait() {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div className="grid h-full w-full place-items-center bg-sand font-display text-7xl text-moss" role="img" aria-label="Portrait placeholder for Akhil Raj V">{profile.monogram}</div>
  ) : (
    <img src={profile.portrait} alt={`Portrait of ${profile.name}`} onError={() => setFailed(true)} className="h-full w-full object-cover object-top" fetchPriority="high" />
  )
}

const steps = [
  ['GRN', 'Verify inbound goods against purchase orders and record the goods receipt.'],
  ['Put-away', 'Move received stock to its storage location and update the system.'],
  ['Cycle count', 'Count physical stock on a rolling basis instead of waiting for a full stock-take.'],
  ['Reconcile', 'Compare physical counts with ERP records and investigate variances.'],
  ['Dispatch', 'Coordinate outbound issues and keep stock movements accurate.'],
]

function Visual() {
  const [step, setStep] = useState(0)
  return (
    <div className="relative mx-auto w-full max-w-xl pb-0 sm:pb-24 md:px-4">
      {/* candidate portrait — the hero's main image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-2xl">
        <Portrait />
        <div className="absolute inset-0 bg-gradient-to-t from-night/30 via-transparent to-transparent" />
      </div>

      {/* reconciliation card (illustrative, no figures) */}
      <div className="relative mt-4 w-full rounded-2xl border border-ink/10 bg-paper p-4 shadow-2xl sm:absolute sm:left-4 sm:top-5 sm:mt-0 sm:w-56 md:-left-6 md:w-60">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Stock reconciliation</p>
          <PackageCheck size={18} className="text-moss" aria-hidden="true" />
        </div>
        {['System', 'Physical'].map((l, i) => (
          <div key={l} className="mt-3">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted">{l}</div>
            <div className="h-2 rounded-full bg-sand"><div className={`h-2 w-full origin-left rounded-full ${i ? 'bg-moss-light' : 'bg-moss'}`} style={{ animation: `grow 1.4s ${0.4 + i * 0.3}s cubic-bezier(.2,.7,.2,1) both` }} /></div>
          </div>
        ))}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {['Loss & excess', 'Nil-sale', 'Ageing'].map((t) => <span key={t} className="rounded-full bg-sand px-2.5 py-1 text-[11px]">{t}</span>)}
        </div>
        <p className="mt-3 text-[10px] text-muted">Illustrative graphic — not live data</p>
      </div>

      {/* warehouse workflow panel (smaller, secondary) */}
      <div className="floaty relative mt-4 h-56 overflow-hidden rounded-2xl bg-night shadow-2xl sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[78%] md:-right-6">
        <img src="/images/warehouse-floor.jpg" alt="Overhead view of a warehouse with racked inventory" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-night/50" />
        <p className="absolute left-3 top-3 rounded-full bg-snow/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-night">Warehouse workflow</p>
        <svg className="absolute inset-x-0 top-[44%] w-full" viewBox="0 0 400 40" fill="none" aria-hidden="true">
          <path d="M20 20 H380" stroke="#faf5f3" strokeOpacity=".7" strokeWidth="1.5" className="flow" />
          {[20, 110, 200, 290, 380].map((x, i) => <circle key={x} cx={x} cy="20" r="5" fill="#ff6b6b" className={i === step ? 'pulse-dot' : ''} stroke="#faf5f3" strokeWidth="1.5" />)}
        </svg>
        <ol className="absolute inset-x-2 top-[62%] flex justify-between font-mono">
          {steps.map(([s], i) => (
            <li key={s}><button onClick={() => setStep(i)} onMouseEnter={() => setStep(i)} aria-pressed={step === i} className={`whitespace-nowrap rounded-full px-1.5 py-1 text-[9px] uppercase tracking-wider transition-colors sm:text-[10px] ${step === i ? 'bg-snow text-night' : 'text-snow/90 hover:bg-snow/20'}`}>{s}</button></li>
          ))}
        </ol>
        <p key={step} aria-live="polite" className="absolute inset-x-3 bottom-3 rounded-lg bg-night/70 p-2 text-[11px] leading-snug text-snow backdrop-blur" style={{ animation: 'rise .4s ease both' }}>{steps[step][1]}</p>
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
          <h1 className="mt-6 font-display text-[2.7rem] leading-[1.02] tracking-tight sm:text-6xl xl:text-[5.4rem]">
            {hero.headline[0].split(' ').map((w, i) => <span key={i} className="word"><span style={{ '--w': `${i * 90}ms` }}>{w}&nbsp;</span></span>)}
            {hero.headline[1].split(' ').map((w, i) => <em key={i} className="word text-moss"><span style={{ '--w': `${(i + 4) * 90}ms` }}>{w}&nbsp;</span></em>)}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#experience" icon="ArrowDownRight">Explore My Experience</Button>
            <Button href="#contact" variant="outline" icon="ArrowRight">Contact Me</Button>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted"><MapPin size={15} className="text-moss" aria-hidden="true" />Based in Calicut, Kerala, India</p>
        </div>
        <Tilt max={6}><Visual /></Tilt>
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
