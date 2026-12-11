import { useEffect, useRef, useState } from 'react'
import { ClipboardCheck, Database, BarChart3, Warehouse, Boxes, LineChart, ArrowDownRight, ArrowRight, Mail, Phone, Link2, Download, Circle } from 'lucide-react'

const Icons = { ClipboardCheck, Database, BarChart3, Warehouse, Boxes, LineChart, ArrowDownRight, ArrowRight, Mail, Phone, Link2, Download }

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
  const base = 'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-offset-4'
  const styles = {
    solid: 'bg-ink text-paper hover:bg-moss',
    outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper',
    light: 'bg-paper text-ink hover:bg-moss-light',
    ghost: 'border border-paper/30 text-paper hover:bg-paper hover:text-ink',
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
