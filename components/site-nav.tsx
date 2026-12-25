 'use client'

import { useEffect, useState } from 'react'
import { Command, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Profile', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(value => !value) }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const commands = [...NAV_LINKS.map(link => ({ label: `Go to ${link.label}`, href: link.href })), { label: 'Open LinkedIn profile', href: 'https://www.linkedin.com/in/rabiya-basri-a4a38326b/' }, { label: 'Send an email', href: 'mailto:rabiyabasri2025@gmail.com' }].filter(item => item.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/90 bg-background/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center bg-accent text-[11px] font-semibold text-white">RB</span><span className="text-xs font-semibold tracking-tight">Rabiya Basri <span className="ml-1 font-normal text-muted-foreground">/ Portfolio</span></span></a>
          <ul className="hidden items-center gap-7 lg:flex">{NAV_LINKS.map(link => <li key={link.href}><a href={link.href} className="nav-link font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground">{link.label}</a></li>)}</ul>
          <button onClick={() => { setQuery(''); setOpen(true) }} className="inline-flex items-center gap-2 border border-border px-3 py-2 text-[10px] text-muted-foreground transition-colors hover:border-accent hover:text-accent" aria-label="Open command palette"><Command className="h-3.5 w-3.5"/><span className="hidden sm:inline">Navigate</span><kbd className="border border-border px-1.5 py-0.5">⌘ K / Ctrl K</kbd></button>
        </nav>
      </header>
      {open && <div className="fixed inset-0 z-[100] flex items-start justify-center bg-[#111923]/55 px-4 pt-[16vh] backdrop-blur-sm" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false) }}>
        <div role="dialog" aria-modal="true" aria-label="Command palette" className="w-full max-w-lg border border-border bg-background shadow-2xl">
          <div className="flex items-center gap-3 border-b border-border px-4"><Command className="h-4 w-4 text-accent"/><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search sections and actions..." className="h-14 min-w-0 flex-1 bg-transparent font-mono text-xs outline-none placeholder:text-muted-foreground"/><button onClick={() => setOpen(false)} aria-label="Close command palette"><X className="h-4 w-4 text-muted-foreground"/></button></div>
          <div className="p-2">{commands.length ? commands.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block px-3 py-3 text-xs text-muted-foreground hover:bg-muted hover:text-accent">↳ {item.label}</a>) : <p className="px-3 py-5 text-xs text-muted-foreground">No matching commands.</p>}</div>
          <div className="border-t border-border px-4 py-2 font-mono text-[9px] text-muted-foreground">ESC TO CLOSE · TYPE TO SEARCH</div>
        </div>
      </div>}
    </>
  )
}
