'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const TAGS = ['Embedded systems', 'Bluetooth control', 'Soil moisture sensing', 'Servo motors', 'Fusion 360', '3D printing']
const PROCESS = [
  ['01', 'Platform and movement', 'Assemble the mobile robot and verify its basic movement.'],
  ['02', 'Electronics checks', 'Research and test the sensors, Bluetooth module and servo motors.'],
  ['03', 'Arm design', 'Design the articulated arm and custom parts in Fusion 360.'],
  ['04', 'Fabrication', '3D-print the arm components and prepare them for assembly.'],
  ['05', 'Integration', 'Mount the arm, connect the sensor and adjust the servo positions.'],
  ['06', 'Prototype testing', 'Test soil sensing and refine the microcontroller behaviour.'],
]
const CHALLENGES = [
  { title: 'Fragile printed parts', issue: 'Some 3D-printed parts broke during handling and testing.', response: 'Reinforce the structure and revisit the geometry and print design.' },
  { title: 'Probe insertion force', issue: 'The arm struggled to push the moisture probe into harder soil.', response: 'The team found that lowering the arm slowly before applying the final push helped. A vertical slider was identified as a stronger option for a future version.' },
  { title: 'Servo jitter and printed-part strength', issue: 'The servos showed unstable movement on battery power, and some 3D-printed parts were fragile during testing.', response: 'Review the power supply and mechanical load, and reinforce or redesign the printed components.' },
]

function RobotSimulator() {
  const [direction, setDirection] = useState('STATIONARY')
  const [arm, setArm] = useState(18)
  const [moisture, setMoisture] = useState(46)
  const [measurement, setMeasurement] = useState('No simulated reading yet')
  const [measureCount, setMeasureCount] = useState(0)
  const measure = () => {
    const condition = moisture < 30 ? 'DRY' : moisture < 65 ? 'MODERATE' : 'WET'
    setMeasurement(`${moisture}% · ${condition}`)
    setMeasureCount((count) => count + 1)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#315447] bg-[#0a1413] text-white shadow-[0_24px_80px_#0005]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div><p className="font-mono text-[10px] tracking-[.2em] text-emerald-200/70">ROBOT.LAB / INTERACTIVE PREVIEW</p><h3 className="mt-1 text-lg font-semibold">Explore the prototype controls</h3></div>
        <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 font-mono text-[9px] tracking-wider text-amber-200">SIMULATION ONLY</span>
      </div>
      <div className="grid lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative flex min-h-[290px] items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_50%_80%,#24463a_0%,#101e1b_48%,#0a1413_100%)] p-6 lg:border-b-0 lg:border-r">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#8bd5a522 1px, transparent 1px), linear-gradient(90deg, #8bd5a522 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
          <div className="relative mt-16 h-28 w-64 max-w-full">
            <div className="absolute bottom-1 left-4 right-4 h-10 rounded-[45%] border-2 border-emerald-100/40 bg-[#263d35] shadow-[0_12px_25px_#0008]" />
            <div className="absolute bottom-0 left-8 flex gap-3">{[0,1,2,3,4,5].map((wheel) => <span key={wheel} className="h-7 w-5 rounded-full border-2 border-slate-400/60 bg-slate-900" />)}</div>
            <div className="absolute bottom-10 left-1/2 h-9 w-20 -translate-x-1/2 rounded-t-xl border border-emerald-100/40 bg-[#476d5b]" />
            <div className="absolute bottom-[4.5rem] left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_16px_#fde68a]" />
            <div className="absolute bottom-[4.8rem] left-1/2 origin-left transition-transform duration-300" style={{ transform: `rotate(${-arm}deg)` }}>
              <div className="h-3 w-24 rounded-full border border-emerald-100/50 bg-emerald-300/80 shadow-[0_0_18px_#6ee7b755]" />
              <div className="absolute right-0 top-[-1.2rem] h-8 w-3 rounded-full border border-emerald-100/50 bg-emerald-200/80" />
              <div className="absolute right-[-.2rem] top-5 h-12 w-1 rounded-full bg-amber-200" />
              <div className="absolute right-[-.45rem] top-[3.1rem] h-2 w-2 rounded-full bg-amber-200" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between font-mono text-[9px] tracking-wider text-emerald-100/45"><span>TRACKED BASE · CONCEPT VIEW</span><span>ARM ANGLE {arm}°</span></div>
        </div>
        <div className="space-y-5 p-5 md:p-6">
          <div className="flex items-center justify-between font-mono text-[10px] text-white/45"><span>01 / DRIVE CONTROL</span><span className="text-emerald-200">{direction}</span></div>
          <div className="grid grid-cols-3 gap-2">
            <span />
            <button onClick={() => setDirection('FORWARD')} className="rounded-lg border border-white/15 bg-white/5 py-3 font-mono text-xs hover:bg-emerald-300/15" aria-label="Move forward">↑</button><span />
            <button onClick={() => setDirection('LEFT')} className="rounded-lg border border-white/15 bg-white/5 py-3 font-mono text-xs hover:bg-emerald-300/15" aria-label="Turn left">←</button>
            <button onClick={() => setDirection('STATIONARY')} className="rounded-lg border border-emerald-200/30 bg-emerald-200/10 py-3 font-mono text-[10px] text-emerald-100 hover:bg-emerald-200/20">STOP</button>
            <button onClick={() => setDirection('RIGHT')} className="rounded-lg border border-white/15 bg-white/5 py-3 font-mono text-xs hover:bg-emerald-300/15" aria-label="Turn right">→</button><span />
            <button onClick={() => setDirection('REVERSE')} className="rounded-lg border border-white/15 bg-white/5 py-3 font-mono text-xs hover:bg-emerald-300/15" aria-label="Move backward">↓</button><span />
          </div>
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-white/45"><label htmlFor="arm-angle">02 / ARM POSITION</label><span className="text-emerald-200">{arm}°</span></div>
            <input id="arm-angle" type="range" min="0" max="75" value={arm} onChange={(event) => setArm(Number(event.target.value))} className="mt-3 w-full accent-emerald-300" />
            <div className="mt-2 flex justify-between gap-2"><button onClick={() => setArm(0)} className="text-xs text-white/65 hover:text-white">Retract arm</button><button onClick={() => setArm(75)} className="text-xs text-white/65 hover:text-white">Lower arm</button></div>
          </div>
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-white/45"><label htmlFor="moisture-level">03 / TEST SENSOR VALUE</label><span className="text-emerald-200">{moisture}%</span></div>
            <input id="moisture-level" type="range" min="0" max="100" value={moisture} onChange={(event) => setMoisture(Number(event.target.value))} className="mt-3 w-full accent-emerald-300" />
            <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-black/30 p-3"><div><p className="font-mono text-[9px] text-white/40">SIMULATED SENSOR OUTPUT</p><p aria-live="polite" className="mt-1 font-mono text-sm text-emerald-200">{measurement}</p></div><button onClick={measure} className="rounded-lg bg-emerald-200 px-3 py-2 font-mono text-[10px] font-semibold text-[#102018] hover:bg-emerald-100">MEASURE</button></div>
            <p className="mt-2 font-mono text-[9px] text-white/35">DEMO READINGS: {measureCount} · No robot, Bluetooth device or physical sensor is connected.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description?: string }) {
  return <div className="mb-9 grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end md:gap-16"><div><p className="font-mono text-[10px] tracking-[.2em] text-emerald-300">{number} / {eyebrow}</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2></div>{description && <p className="max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>}</div>
}

export default function SoilInspectionPage() {
  return (
    <main className="min-h-screen bg-[#0b1112] text-[#edf3ef]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-6 md:px-8 md:pt-10">
        <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[10px] tracking-wider text-white/45"><Link href="/#work" className="transition-colors hover:text-emerald-200">← RABIYA / SELECTED WORK</Link><span>PROJECT.FILE · REALTIME SYSTEMS · WS 2023/24</span></nav>
        <header className="grid gap-8 pb-14 pt-12 lg:grid-cols-[1fr_.85fr] lg:items-center lg:pb-20 lg:pt-20">
          <div>
            <p className="font-mono text-[10px] tracking-[.22em] text-emerald-300">~/projects/soil-moisture-robot</p>
            <h1 className="mt-5 text-5xl font-semibold leading-[.98] tracking-[-.05em] text-balance md:text-7xl">Soil Moisture<br /><span className="text-emerald-300">Inspection Robot.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/65 md:text-lg">A group-built mobile prototype that combines Bluetooth remote control, a servo-driven inspection arm and soil-moisture sensing.</p>
            <div className="mt-7 flex flex-wrap gap-2">{TAGS.map(tag => <span key={tag} className="rounded-md border border-white/10 bg-white/[.035] px-3 py-1.5 font-mono text-[10px] text-white/60">{tag}</span>)}</div>
            <div className="mt-9 flex flex-wrap gap-6 font-mono text-[10px] text-white/45"><span><b className="text-white/80">TYPE</b> · Group project</span><span><b className="text-white/80">COURSE</b> · Real-Time Systems</span><span><b className="text-white/80">TERM</b> · WS 2023/24</span></div>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121c1b]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 font-mono text-[9px] text-white/40"><span className="h-2 w-2 rounded-full bg-red-400/70" /><span className="h-2 w-2 rounded-full bg-amber-300/70" /><span className="h-2 w-2 rounded-full bg-emerald-300/70" /><span className="ml-2">prototype-overview.png</span></div>
            <div className="relative aspect-[5/4]"><Image src="/projects/soil-robot-showcase.png" alt="The Soil Moisture Inspection Robot physical prototype" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" /></div>
            <div className="flex justify-between border-t border-white/10 px-4 py-3 font-mono text-[9px] text-white/40"><span>PHYSICAL PROTOTYPE</span><span>01 / 02</span></div>
          </div>
        </header>
        <nav className="sticky top-0 z-20 -mx-5 mb-14 flex gap-5 overflow-x-auto border-y border-white/10 bg-[#0b1112]/95 px-5 py-3 font-mono text-[9px] tracking-wider text-white/45 backdrop-blur md:-mx-8 md:px-8">{['OVERVIEW','SIMULATOR','ARCHITECTURE','BUILD LOG','LESSONS'].map((item, index) => <a key={item} href={`#${['overview','simulator','architecture','build-log','lessons'][index]}`} className="shrink-0 transition-colors hover:text-emerald-200">{item}</a>)}</nav>

        <section id="overview" className="scroll-mt-24">
          <SectionHeading number="01" eyebrow="PROJECT OVERVIEW" title="A small robot built to take measurements in the field." description="The project brought together a mobile platform, a remotely controlled arm and a soil-moisture sensor. The goal was to build and test a working physical concept, then identify what would need to improve in another iteration." />
          <div className="grid gap-3 sm:grid-cols-3">{[['CONTROL','HC-08 Bluetooth','Phone commands sent over a serial connection'],['MECHANISM','3 servo motors','Two synchronised arm servos; a third rotation servo was mounted but disabled'],['OUTPUT','Analog moisture reading','Sensor value classified and returned to the phone']].map(([label,value,detail]) => <article key={label} className="rounded-xl border border-white/10 bg-white/[.025] p-5"><p className="font-mono text-[9px] tracking-widest text-emerald-300/75">{label}</p><p className="mt-3 text-xl font-semibold">{value}</p><p className="mt-2 text-xs leading-5 text-white/45">{detail}</p></article>)}</div>
          <div className="mt-8 grid gap-6 rounded-xl border border-white/10 bg-[#111b1a] p-5 md:grid-cols-[.8fr_1.2fr] md:p-7">
            <div><p className="font-mono text-[10px] tracking-widest text-emerald-300">PROTOTYPE CONFIGURATION</p><h3 className="mt-3 text-2xl font-semibold">The hardware and control setup.</h3><p className="mt-3 text-sm leading-7 text-white/50">The team used a tracked mobile base and an Arduino-based controller. A two-segment arm carried the soil-moisture probe, with the two arm servos moving in a coordinated sequence.</p></div>
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div className="border-l border-emerald-300/50 pl-4"><dt className="font-mono text-[9px] tracking-widest text-white/35">MOBILE PLATFORM</dt><dd className="mt-1 font-medium">DFRobot Devastator tracked base</dd></div>
              <div className="border-l border-emerald-300/50 pl-4"><dt className="font-mono text-[9px] tracking-widest text-white/35">CONTROLLER</dt><dd className="mt-1 font-medium">Romeo V1 · Arduino-based</dd></div>
              <div className="border-l border-emerald-300/50 pl-4"><dt className="font-mono text-[9px] tracking-widest text-white/35">COMMUNICATION</dt><dd className="mt-1 font-medium">HC-08 Bluetooth · UART serial</dd></div>
              <div className="border-l border-emerald-300/50 pl-4"><dt className="font-mono text-[9px] tracking-widest text-white/35">MECHANISM</dt><dd className="mt-1 font-medium">Two-segment, 3D-printed arm designed in Fusion 360</dd></div>
              <div className="border-l border-emerald-300/50 pl-4"><dt className="font-mono text-[9px] tracking-widest text-white/35">ACTUATION</dt><dd className="mt-1 font-medium">Two positional servos with synchronised movement</dd></div>
              <div className="border-l border-emerald-300/50 pl-4"><dt className="font-mono text-[9px] tracking-widest text-white/35">SENSING</dt><dd className="mt-1 font-medium">Soil-moisture probe with analog readout</dd></div>
            </dl>
          </div>
          <p className="mt-4 text-xs leading-6 text-white/40">The prototype was also field-tested outdoors in winter conditions. The details above describe the shared group build; individual task ownership is not assigned here.</p>
        </section>

        <section id="simulator" className="mt-20 scroll-mt-24">
          <SectionHeading number="02" eyebrow="TRY THE CONTROLS" title="A hands-on preview of the robot workflow." description="Use the controls to explore movement, arm position and an example moisture reading. This is an illustrative browser simulation—not a digital twin or a live connection to the physical prototype." />
          <RobotSimulator />
        </section>

        <section id="architecture" className="mt-20 scroll-mt-24">
          <SectionHeading number="03" eyebrow="SYSTEM DESIGN" title="From phone command to sensor feedback." description="The prototype links remote input with physical movement and a measurement step. The diagram below is a high-level explanation of the system, not a wiring schematic." />
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">{[['01','PHONE','Operator input','Movement and arm commands'],['02','ROBOT CONTROL','Bluetooth + controller','Receives commands and drives the mechanism'],['03','INSPECTION','Arm + moisture sensor','Positions the probe and returns a reading']].map(([n,title,sub,desc]) => <div key={n} className="rounded-xl border border-white/10 bg-[#111b1a] p-5"><p className="font-mono text-[10px] text-emerald-300">{n} / {title}</p><h3 className="mt-5 text-lg font-semibold">{sub}</h3><p className="mt-2 text-sm leading-6 text-white/50">{desc}</p></div>)}</div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="font-mono text-[10px] tracking-widest text-emerald-300">HARDWARE / COMPONENTS</p><h3 className="mt-3 text-2xl font-semibold">The parts behind the build.</h3><p className="mt-3 text-sm leading-7 text-white/50">The electronics were combined with custom 3D-printed mechanical parts for the inspection arm.</p><ul className="mt-5 grid grid-cols-2 gap-2 text-xs text-white/65">{['Soil moisture sensor','Bluetooth module','3 servo motors','Output module','Connecting wires','Custom 3D-printed parts'].map(item => <li key={item} className="border-l border-emerald-300/50 py-1 pl-3">{item}</li>)}</ul></div>
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#111b1a]"><div className="relative aspect-[4/3]"><Image src="/projects/soil-components.png" alt="Components used in the soil inspection robot project" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-contain p-3" /></div><figcaption className="border-t border-white/10 px-4 py-3 font-mono text-[9px] text-white/40">PROJECT ASSET · ELECTRONICS AND MECHANICAL COMPONENTS</figcaption></figure>
          </div>
          <div className="mt-6 rounded-xl border border-white/10 bg-[#111b1a] p-5 md:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><p className="font-mono text-[10px] tracking-widest text-emerald-300">CONTROL FLOW / CONCEPTUAL</p><span className="font-mono text-[9px] text-white/35">PSEUDOCODE · NOT SOURCE CODE</span></div><pre className="mt-5 overflow-x-auto text-xs leading-7 text-emerald-100/75"><code>{'wait for phone command\n      ↓\nreceive command over Bluetooth\n      ↓\nupdate robot movement or arm position\n      ↓\nposition soil-moisture probe\n      ↓\nread sensor value\n      ↓\nsend measurement to connected device'}</code></pre></div>
        </section>

        <section id="build-log" className="mt-20 scroll-mt-24">
          <SectionHeading number="04" eyebrow="BUILD LOG" title="From first component tests to an assembled prototype." description="The work moved between electronics testing, mechanical design, fabrication and integration. Each stage exposed something that needed to be adjusted before the next test." />
          <ol className="border-y border-white/10">{PROCESS.map(([n,title,desc]) => <li key={n} className="grid gap-2 border-b border-white/10 py-5 last:border-0 sm:grid-cols-[60px_1fr_1.2fr] sm:items-start"><span className="font-mono text-xs text-emerald-300">{n}</span><h3 className="font-medium">{title}</h3><p className="text-sm leading-6 text-white/45">{desc}</p></li>)}</ol>
        </section>

        <section id="lessons" className="mt-20 scroll-mt-24">
          <SectionHeading number="05" eyebrow="TESTING / LESSONS LEARNED" title="The most useful findings came from testing." description="The physical prototype revealed limitations that were difficult to understand from the design alone. These became the starting points for future improvements." />
          <div className="grid gap-3 md:grid-cols-3">{CHALLENGES.map((item,index) => <article key={item.title} className="rounded-xl border border-white/10 bg-white/[.025] p-5"><p className="font-mono text-[9px] tracking-widest text-amber-200/75">CHALLENGE 0{index+1}</p><h3 className="mt-4 text-lg font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-white/55">{item.issue}</p><div className="mt-5 border-t border-white/10 pt-4"><p className="font-mono text-[9px] text-emerald-300/75">RESPONSE / NEXT DESIGN CONSIDERATION</p><p className="mt-2 text-sm leading-6 text-white/65">{item.response}</p></div></article>)}</div>
          <div className="mt-6 rounded-xl border border-white/10 bg-[#111b1a] p-5 md:p-7">
            <p className="font-mono text-[10px] tracking-widest text-emerald-300">DEBUGGING NOTES / EMBEDDED CONTROL</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/60">
              <li><span className="font-medium text-white/85">Bluetooth serial wiring:</span> RX and TX were initially crossed; swapping the connections restored communication.</li>
              <li><span className="font-medium text-white/85">Uploading firmware:</span> the HC-08 shared the serial pins, so it had to be disconnected while flashing the controller.</li>
              <li><span className="font-medium text-white/85">Arm movement:</span> the two positional servos were driven with interpolated movement so they could move together rather than jumping independently.</li>
              <li><span className="font-medium text-white/85">Base rotation:</span> a rotation servo remained mounted but was disabled in the tested configuration.</li>
            </ul>
          </div>
          <div className="mt-5 rounded-xl border border-emerald-300/20 bg-emerald-300/[.045] p-6 md:p-8"><p className="font-mono text-[10px] tracking-widest text-emerald-300">POSSIBLE NEXT ITERATION</p><h3 className="mt-3 text-2xl font-semibold">Make the sensing mechanism more reliable.</h3><p className="mt-3 max-w-3xl text-sm leading-7 text-white/55">Ideas for a future version included reinforcing and redesigning the arm, adding a vertical slider for more direct probe movement, and exploring additional sensors and autonomous movement.</p></div>
        </section>

        <footer className="mt-20 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-end"><div><p className="font-mono text-[9px] tracking-widest text-white/35">END OF PROJECT.FILE</p><p className="mt-2 text-lg font-semibold">Soil Moisture Inspection Robot</p><p className="mt-1 text-xs text-white/40">Real-Time Systems · Group project · WS 2023/24</p></div><Link href="/#work" className="font-mono text-xs text-emerald-300 transition-colors hover:text-white">← BACK TO SELECTED WORK</Link></footer>
      </div>
    </main>
  )
}
