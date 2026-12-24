'use client'

import { useState } from 'react'
import { ArrowRight, Bug, Wrench } from 'lucide-react'

const issues = [
  { id: '01', area: 'INTEGRATION', title: 'Serial communication and firmware upload', problem: 'The HC-08 Bluetooth module shared the controller serial pins used during firmware upload.', fix: 'Disconnect the HC-08 while uploading firmware, then reconnect it for operation.', lesson: 'A shared serial interface affects both development workflow and runtime communication.' },
  { id: '02', area: 'DEBUGGING', title: 'RX / TX signal mapping', problem: 'The initial serial connection did not work because the RX and TX connections were crossed.', fix: 'Swapping the RX and TX connections restored communication between the Bluetooth module and controller.', lesson: 'Verify signal direction at both ends before debugging higher-level command handling.' },
  { id: '03', area: 'MOTION CONTROL', title: 'Coordinated arm movement', problem: 'The two arm servos needed to move together to produce a controlled motion.', fix: 'Interpolated servo movement was used to coordinate the two positional servos.', lesson: 'Coordinated motion requires both actuators to follow a compatible movement profile.' },
  { id: '04', area: 'HARDWARE / TESTING', title: 'Power and mechanical reliability', problem: 'Servo jitter appeared when running from the battery. Some printed parts were fragile, and the probe struggled in harder soil.', fix: 'The probe was lowered slowly at first and then driven at full speed to improve penetration. Testing also highlighted the need to review power delivery and reinforce fragile printed parts.', lesson: 'A prototype must be evaluated under physical operating conditions, not only during assembly.' },
]

export function SoilDebugExplorer() {
  const [active, setActive] = useState(0)
  const issue = issues[active]

  return (
    <div className="overflow-hidden border border-border bg-card">
      <div className="grid md:grid-cols-[.8fr_1.2fr]">
        <div className="border-b border-border p-3 md:border-b-0 md:border-r">
          <p className="px-3 py-3 font-mono text-[10px] tracking-widest text-muted-foreground">DEBUG LOG / SELECT AN ISSUE</p>
          {issues.map((item, index) => <button key={item.id} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`flex w-full items-start gap-3 px-3 py-4 text-left transition-colors ${active === index ? 'bg-accent/10 text-accent' : 'text-muted-foreground hover:bg-muted/50 hover:text-accent'}`}><span className="pt-0.5 font-mono text-[10px] opacity-60">{item.id}</span><span className="min-w-0 flex-1"><span className="block font-mono text-[9px] tracking-wider opacity-60">{item.area}</span><span className="mt-1 block text-sm font-medium">{item.title}</span></span><ArrowRight className={`mt-1 h-3.5 w-3.5 ${active === index ? 'opacity-100' : 'opacity-0'}`} /></button>)}
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-accent"><Bug className="h-3.5 w-3.5" /> ISSUE {issue.id} / {issue.area}</div>
          <h3 className="mt-4 text-2xl font-semibold text-foreground">{issue.title}</h3>
          <div className="mt-7 grid gap-6">
            <div><p className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-rose-300"><Bug className="h-3.5 w-3.5" /> WHAT HAPPENED</p><p className="mt-2 text-sm leading-7 text-muted-foreground">{issue.problem}</p></div>
            <div><p className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-accent"><Wrench className="h-3.5 w-3.5" /> RESPONSE</p><p className="mt-2 text-sm leading-7 text-foreground/75">{issue.fix}</p></div>
          </div>
          <div className="mt-7 border-t border-border pt-5"><p className="font-mono text-[10px] tracking-wider text-muted-foreground">ENGINEERING TAKEAWAY</p><p className="mt-2 text-sm leading-6 text-foreground/75">{issue.lesson}</p></div>
          <div className="mt-6 flex items-center justify-between"><span className="font-mono text-[10px] text-muted-foreground">{String(active + 1).padStart(2, '0')} / 04</span><button type="button" onClick={() => setActive((active + 1) % issues.length)} className="font-mono text-[10px] text-accent hover:text-accent">Next issue →</button></div>
        </div>
      </div>
    </div>
  )
}
