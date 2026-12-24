'use client'

import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Terminal, CornerDownLeft, RotateCcw } from 'lucide-react'

type Line = { command?: string; output: string }

const HELP = [
  'Available commands:',
  '  about       — a short introduction',
  '  projects     — featured engineering work',
  '  experience   — professional background',
  '  stack        — technologies and tools',
  '  contact      — ways to connect',
  '  clear        — clear the terminal',
]

const RESPONSES: Record<string, string[]> = {
  help: HELP,
  about: [
    'I’m Rabiya Basri, a Software Engineer with an M.Sc. in Software Engineering.',
    'My work sits across Unity/C#, XR visualization, data workflows and interactive systems.',
  ],
  projects: [
    '01  Soil Moisture Inspection Robot — embedded control, Bluetooth and a servo-driven probe.',
    '02  Radiation Leakage Visualization — Unity/C# AR visualization of measurement data.',
    '03  VR Safety Training — multi-environment VR training built with Unity and Oculus Quest 2.',
    'Use the Selected Work section above to explore the case studies.',
  ],
  experience: [
    'Siemens Healthineers — internship, working student and Master’s thesis.',
    'TUM — Student Assistant, Data Mining (Python automation).',
    'Accenture — Platform Experience Associate.',
  ],
  stack: [
    'XR & 3D       Unity · C# · OpenXR · Magic Leap 2 · Oculus Quest 2',
    'Development   .NET · Python · JavaScript · TypeScript · SQL',
    'Data          pandas · Selenium · BeautifulSoup · CSV / JSON',
    'Design        Figma · interaction design · usability testing',
  ],
  contact: [
    'Email    rabiyabasri2025@gmail.com',
    'LinkedIn linkedin.com/in/rabiya-basri-a4a38326b/',
    'I’d be happy to talk about software, XR and engineering opportunities.',
  ],
}

const QUICK_COMMANDS = ['help', 'projects', 'stack', 'experience', 'contact']

export function InteractiveTerminal() {
  const [history, setHistory] = useState<Line[]>([
    { output: 'RabiyaOS · portfolio terminal' },
    { output: 'A small interactive index of my work. Type help to get started.' },
  ])
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function runCommand(raw: string) {
    const command = raw.trim().toLowerCase()
    if (!command) return
    if (command === 'clear') {
      setHistory([])
      setValue('')
      return
    }
    const response = RESPONSES[command]
    setHistory(current => [
      ...current,
      { command: raw.trim(), output: response ? response.join('\n') : `Command not found: ${command}. Type help to see available commands.` },
    ])
    setValue('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    runCommand(value)
  }

  return (
    <section id="terminal" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">05 / INTERACTIVE.SHELL</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">Explore from the terminal.</h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">A keyboard-friendly shortcut to the projects, tools and experience behind this portfolio.</p>
        </div>

        <div className="terminal-window mt-10 overflow-hidden rounded-2xl">
          <div className="terminal-topbar flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2"><span className="terminal-dot" /><span className="terminal-dot" /><span className="terminal-dot" /><span className="ml-2 font-mono text-[10px]">rabiya@portfolio: ~</span></div>
            <Terminal className="h-4 w-4 text-accent/70" />
          </div>
          <div className="min-h-[250px] max-h-[390px] space-y-3 overflow-y-auto p-5 font-mono text-xs leading-6 sm:p-7" aria-live="polite">
            {history.map((line, index) => <div key={index}>
              {line.command && <p><span className="terminal-prompt">rabiya@portfolio:~$</span> <span className="text-white">{line.command}</span></p>}
              <pre className="terminal-output whitespace-pre-wrap font-mono">{line.output}</pre>
            </div>)}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <label htmlFor="portfolio-terminal-input" className="shrink-0 terminal-prompt">rabiya@portfolio:~$</label>
              <input ref={inputRef} id="portfolio-terminal-input" value={value} onChange={event => setValue(event.target.value)} autoComplete="off" spellCheck={false} aria-label="Enter a portfolio terminal command" className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-slate-600" placeholder="type a command..." />
              <button type="submit" aria-label="Run command" className="rounded-md p-1.5 text-accent transition-colors hover:bg-white/10"><CornerDownLeft className="h-4 w-4" /></button>
            </form>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-6">
            <div className="flex flex-wrap gap-2">
              {QUICK_COMMANDS.map(command => <button key={command} type="button" onClick={() => runCommand(command)} className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] text-slate-400 transition-colors hover:border-accent/50 hover:text-accent">{command}</button>)}
            </div>
            <button type="button" onClick={() => { setHistory([{ output: 'Terminal reset. Type help to get started.' }]); setValue(''); inputRef.current?.focus() }} className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-500 transition-colors hover:text-accent"><RotateCcw className="h-3 w-3" /> reset</button>
          </div>
        </div>
      </div>
    </section>
  )
}
