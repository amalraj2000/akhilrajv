import { Mail, Phone, MapPin, Link2 } from 'lucide-react'
import { Button, Reveal } from './ui'
import { contact, profile } from '../data/content'

export default function Contact() {
  const rows = [
    [Phone, 'Phone', profile.phone, `tel:+91${profile.phone}`],
    [Mail, 'Email', profile.email, `mailto:${profile.email}`],
    [MapPin, 'Location', profile.location],
    [Link2, 'LinkedIn', profile.linkedin.replace('https://', ''), profile.linkedin],
  ]
  return (
    <section id="contact" className="bg-night text-snow">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss-light">06 — Contact</p>
          <h2 className="mt-4 max-w-5xl font-display text-5xl leading-[1] tracking-tight sm:text-7xl md:text-8xl">{contact.heading}</h2>
          <p className="mt-8 max-w-xl text-lg text-snow/70">{contact.text}</p>
        </Reveal>
        <Reveal className="mt-12 flex flex-wrap gap-3">
          <Button variant="light" href={`mailto:${profile.email}`} icon="Mail">Send an Email</Button>
          <Button variant="ghost" href={`tel:+91${profile.phone}`} icon="Phone">Call Me</Button>
          <Button variant="ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer" icon="Link2">Connect on LinkedIn</Button>
          <Button variant="ghost" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" icon="MessageCircle">Chat on WhatsApp</Button>
          <Button variant="ghost" href={profile.cv} download icon="Download">Download My CV</Button>
        </Reveal>
        <dl className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-snow/15 sm:grid-cols-2">
          {rows.map(([I, l, v, h]) => (
            <div key={l} className="min-w-0 bg-night p-5 sm:p-7">
              <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-moss-light"><I size={15} aria-hidden="true" />{l}</dt>
              <dd className="mt-3 break-words text-lg">{h ? <a href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="underline decoration-snow/30 underline-offset-4 transition-colors hover:decoration-moss-light">{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
