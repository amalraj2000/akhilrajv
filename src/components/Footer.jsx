import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-paper/15 bg-ink text-paper/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p><span className="font-medium text-paper">{profile.name}</span> · {profile.title}</p>
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <a className="hover:text-paper" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="hover:text-paper" href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </p>
      </div>
    </footer>
  )
}
