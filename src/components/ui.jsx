import { useEffect, useRef, useState } from 'react'
import { ClipboardCheck, Database, BarChart3, Warehouse, Boxes, LineChart, ArrowDownRight, ArrowRight, Mail, Phone, Link2, Download, ArrowUp, MessageCircle, Sun, Moon, Circle } from 'lucide-react'

const Icons = { ClipboardCheck, Database, BarChart3, Warehouse, Boxes, LineChart, ArrowDownRight, ArrowRight, Mail, Phone, Link2, Download, ArrowUp, MessageCircle, Sun, Moon }

export function Icon({ name, ...props }) {
  const C = Icons[name] || Circle
  return <C aria-hidden="true" strokeWidth={1.5} {...props} />
}

export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [seen]) // eslint-disable-line react-hooks/exhaustive-deps
  return [ref, seen]
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  return <Tag ref={ref} style={{ '--d': `${delay}ms` }} className={`reveal ${seen ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>
}

export function Counter({ to, suffix = '' }) {
  const [ref, seen] = useInView()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to)
    let raf; const t0 = performance.now(), dur = 1400
    const tick = (t) => { const p = Math.min((t - t0) / dur, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref}>{v}{suffix}</span>
}

export function Button({ href, variant = 'solid', icon, children, ...rest }) {
  const base = 'group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-offset-4'
  const styles = {
    solid: 'bg-ink text-paper hover:bg-moss',
    outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper',
    light: 'bg-snow text-night hover:bg-moss-light',
    ghost: 'border border-snow/30 text-snow hover:bg-snow hover:text-night',
  }
  return (
    <a href={href} className={`${base} ${styles[variant]}`} {...rest}>
      {children}{icon && <Icon name={icon} size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />}
    </a>
  )
}

export function SectionHead({ eyebrow, title, light }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${light ? 'text-moss-light' : 'text-moss'}`}>{eyebrow}</p>
      <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">{title}</h2>
    </Reveal>
  )
}

/** Tilts its child toward the pointer (desktop only, respects reduced motion). */
export function Tilt({ max = 8, className = '', children }) {
  const ref = useRef(null)
  const ok = () => window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
  const move = (e) => {
    if (!ok()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(1000px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`transition-transform duration-300 ease-out will-change-transform ${className}`}>{children}</div>
}

/** Adds a cursor-following glow to a card via CSS vars (--mx / --my). */
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => { const h = document.documentElement; setP(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1)) }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-moss" style={{ transform: `scaleX(${p})` }} role="presentation" />
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a href="#home" aria-label="Back to top" className={`fixed bottom-6 left-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-ink text-paper shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-moss ${show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
      <Icons.ArrowUp size={18} aria-hidden="true" />
    </a>
  )
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return active
}

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* ignore */ }
    setDark(next)
  }
  return (
    <button onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark}
      className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-colors hover:border-moss hover:text-moss">
      {dark ? <Icons.Sun size={17} aria-hidden="true" /> : <Icons.Moon size={17} aria-hidden="true" />}
    </button>
  )
}

export function WhatsAppFab({ href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Akhil on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#1fa855] px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#188c46]">
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1fa855]/40 [animation-duration:2.5s]" aria-hidden="true" />
      <Icons.MessageCircle size={20} aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}
