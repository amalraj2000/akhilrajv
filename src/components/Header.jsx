import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { nav, profile } from '../data/content'
import { useActiveSection, ThemeToggle } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(nav.map(([, h]) => h.slice(1)))
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-paper/90 backdrop-blur border-b border-ink/10' : ''}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#home" aria-label={`${profile.name} — home`} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-lg text-paper">{profile.monogram}</span>
          <span className="hidden font-medium sm:block">{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-8 text-sm lg:flex">
          {nav.map(([l, h]) => (
            <li key={h}><a href={h} aria-current={active === h.slice(1) ? 'true' : undefined} className={`relative py-1 transition-colors hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-moss after:transition-transform hover:after:scale-x-100 ${active === h.slice(1) ? 'text-ink after:scale-x-100' : 'text-ink/70 after:scale-x-0'}`}>{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-moss">
            <Download size={15} aria-hidden="true" /><span>Download CV</span>
          </a>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-nav" className="border-t border-ink/10 px-5 pb-6 pt-2 lg:hidden">
          {nav.map(([l, h]) => (
            <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-4 font-display text-3xl">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
