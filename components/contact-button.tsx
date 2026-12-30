'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'

const EMAIL = 'rabiyabasri2025@gmail.com'

export function ContactButton() {
  const [status, setStatus] = useState('')
  const onClick = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setStatus('Email copied') }
    catch { setStatus(EMAIL) }
  }
  // The mailto link still opens an email app where one is set up
  return <a href={`mailto:${EMAIL}`} onClick={onClick} className="inline-flex items-center gap-2 border border-border bg-card px-5 py-3.5 text-sm font-medium hover:border-accent hover:text-accent"><Mail className="h-4 w-4"/><span aria-live="polite">{status || 'Contact'}</span></a>
}
