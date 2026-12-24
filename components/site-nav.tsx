'use client'

import { useEffect, useState } from 'react'
import { Command, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(value => !value)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const commands = [
    ...NAV_LINKS.map(link => ({ label: `Go to ${link.label}`, href: link.href })),
    { label: 'Open LinkedIn profile', href: 'https://www.linkedin.com/in/rabiya-basri-a4a38326b/' },
    { label: 'Send an email', href: 'mailto:rabiyabasri2025@gmail.com' },
  ].filter(item => item.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-semibold tracking-tight"><span className="text-accent">RB</span> / rabiya-basri</a>
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map(link => <li key={link.href}><a href={link.href} className="nav-link font-mono text-[11px] text-muted-foreground transition-colors hover:text-accent">{link.label.toLowerCase()}</a></li>)}
          </ul>
          <button data-magnetic onClick={() => { setQuery(''); setOpen(true) }} className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent" aria-label="Open command palette">
            <Command className="h-3.5 w-3.5" /><span className="hidden sm:inline">Command</span><kbd className="rounded border border-border px-1.5 py-0.5">⌘ K</kbd>
          </button>
        </nav>
      </header>
      {open && <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[16vh] backdrop-blur-sm" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false) }}>
        <div role="dialog" aria-modal="true" aria-label="Command palette" className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Command className="h-4 w-4 text-accent" />
            <input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search pages and actions..." className="h-14 min-w-0 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground" />
            <button onClick={() => setOpen(false)} aria-label="Close command palette"><X className="h-4 w-4 text-muted-foreground" /></button>
          </div>
          <div className="p-2">
            {commands.length ? commands.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 font-mono text-xs text-muted-foreground hover:bg-muted hover:text-accent">↳ {item.label}</a>) : <p className="px-3 py-5 font-mono text-xs text-muted-foreground">No matching commands.</p>}
          </div>
          <div className="border-t border-border px-4 py-2 font-mono text-[10px] text-muted-foreground">ESC to close · Type to search</div>
        </div>
      </div>}
    </>
  )
}
