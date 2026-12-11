import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { experience } from '../data/content'

function Item({ job, open, setOpen, i }) {
  const id = `job-${job.n}`
  return (
    <Reveal as="li" delay={i * 60} className="relative border-t border-snow/15 pl-8 md:pl-0">
      <span className="absolute left-0 top-9 h-2.5 w-2.5 rounded-full bg-moss-light ring-4 ring-night md:hidden" aria-hidden="true" />
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} className="group grid w-full gap-3 py-8 text-left md:grid-cols-[5rem_1fr_16rem_2.5rem] md:items-center md:gap-8">
        <span className="font-mono text-sm text-moss-light">{job.n}</span>
        <span>
          <span className="block font-display text-4xl leading-tight transition-colors group-hover:text-moss-light md:text-5xl">{job.company}</span>
          <span className="mt-1 block text-snow/70">{job.role}</span>
        </span>
        <span className="font-mono text-xs uppercase tracking-wider text-snow/60 md:text-right">
          {job.dates}{job.current && <span className="ml-2 inline-block rounded-full bg-moss px-2 py-0.5 text-snow">Current</span>}
        </span>
        <span className={`hidden h-10 w-10 place-items-center rounded-full border border-snow/30 transition-all duration-300 group-hover:bg-snow group-hover:text-night md:grid ${open ? 'rotate-45' : ''}`}><Plus size={18} aria-hidden="true" /></span>
      </button>
      <div id={id} className={`grid transition-all duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="grid gap-6 pb-10 md:grid-cols-[5rem_1fr] md:gap-8">
            <span className="hidden md:block" />
            <div>
              <p className="mb-5 max-w-xl text-snow/70">{job.summary}</p>
              <ul className="space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-snow/90"><span className="mt-2.5 h-px w-4 shrink-0 bg-moss-light" aria-hidden="true" />{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Experience() {
  const [openSet, setOpenSet] = useState(new Set(['01']))
  const toggle = (n, v) => setOpenSet((s) => { const x = new Set(s); v ? x.add(n) : x.delete(n); return x })
  const all = openSet.size === experience.length
  return (
    <section id="experience" className="bg-night text-snow">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <SectionHead light eyebrow="02 — Experience" title="Where I’ve worked." />
        <button onClick={() => setOpenSet(all ? new Set() : new Set(experience.map((j) => j.n)))} className="mb-6 rounded-full border border-snow/30 px-5 py-2 text-sm transition-colors hover:bg-snow hover:text-night">{all ? 'Collapse all' : 'Expand all'}</button>
        <ol className="relative border-b border-snow/15 before:absolute before:bottom-0 before:left-[4px] before:top-0 before:w-px before:bg-snow/15 md:before:hidden">
          {experience.map((j, i) => <Item key={j.n} job={j} i={i} open={openSet.has(j.n)} setOpen={(v) => toggle(j.n, v)} />)}
        </ol>
      </div>
    </section>
  )
}
