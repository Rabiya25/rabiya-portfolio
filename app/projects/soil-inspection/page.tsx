import Image from 'next/image'
import Link from 'next/link'

const facts = [
  ['PLATFORM', 'DFRobot Devastator · tracked chassis'],
  ['CONTROLLER', 'Romeo V1 · Arduino-compatible'],
  ['COMMUNICATION', 'HC-08 Bluetooth · UART serial'],
  ['MECHANISM', 'Fusion 360 · 3D-printed two-segment arm'],
  ['ACTUATION', 'Two synchronised positional servos'],
  ['SENSING', 'Soil-moisture probe · analog input'],
]

const stages = [
  { id: '01', title: 'Command input', detail: 'The operator sends movement or arm commands from a phone over Bluetooth.' },
  { id: '02', title: 'Serial communication', detail: 'The HC-08 module passes the received command to the controller over UART.' },
  { id: '03', title: 'Control and actuation', detail: 'The controller maps commands to tracked-base movement and coordinated servo positions.' },
  { id: '04', title: 'Measurement', detail: 'The probe is positioned in the soil and the moisture sensor provides an analog reading.' },
  { id: '05', title: 'Feedback', detail: 'The measured value is processed and sent back to the phone for the operator.' },
]

const engineeringNotes = [
  {
    title: 'Serial communication and firmware upload',
    problem: 'The Bluetooth module shared the controller serial pins used during firmware upload.',
    response: 'The HC-08 had to be disconnected while uploading firmware, then reconnected for operation.',
    area: 'INTEGRATION',
  },
  {
    title: 'RX / TX signal mapping',
    problem: 'The initial serial connection did not work because the RX and TX connections were crossed.',
    response: 'Swapping the connections restored communication between the Bluetooth module and controller.',
    area: 'DEBUGGING',
  },
  {
    title: 'Coordinated arm movement',
    problem: 'The two arm servos needed to move together to produce a controlled motion.',
    response: 'Interpolated servo movement was used to coordinate the two positional servos.',
    area: 'MOTION CONTROL',
  },
  {
    title: 'Power and mechanical reliability',
    problem: 'Servo jitter appeared when running from the battery, while some printed parts were fragile and the probe struggled in harder soil.',
    response: 'These tests highlighted the need to review power delivery, reinforce the printed structure and consider a more direct vertical probe mechanism.',
    area: 'HARDWARE / TESTING',
  },
]

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-emerald-300">
      <span>{index}</span><span className="h-px w-8 bg-emerald-300/50" /><span>{label}</span>
    </div>
  )
}

export default function SoilInspectionPage() {
  return (
    <main className="min-h-screen bg-[#0b1118] text-[#e7edf2]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-6 md:px-10">
        <nav className="flex items-center justify-between border-b border-white/10 pb-5 text-xs text-slate-400">
          <Link href="/#work" className="transition-colors hover:text-white">← Back to selected work</Link>
          <span className="hidden font-mono tracking-wider sm:block">ENGINEERING CASE STUDY&nbsp; / &nbsp;2023–24</span>
        </nav>

        <header className="grid gap-10 border-b border-white/10 py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.18em] text-emerald-300">Embedded systems · Robotics · Group project</p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-.04em] md:text-6xl">Soil moisture<br /><span className="text-slate-400">inspection robot</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">A mobile prototype integrating Bluetooth command input, embedded control, a servo-actuated probe mechanism and soil-moisture measurement.</p>
            <div className="mt-9 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Project type</p><p className="mt-1 text-sm text-slate-200">Team project</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Course</p><p className="mt-1 text-sm text-slate-200">Real-Time Systems</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Period</p><p className="mt-1 text-sm text-slate-200">WS 2023/24</p></div>
            </div>
          </div>
          <figure className="overflow-hidden border border-white/10 bg-[#111b24]">
            <div className="relative aspect-[5/4]">
              <Image src="/projects/soil-robot-showcase.png" alt="Physical prototype of the soil moisture inspection robot" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
            <figcaption className="flex justify-between border-t border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-slate-500"><span>Physical prototype</span><span>Fig. 01</span></figcaption>
          </figure>
        </header>

        <div className="grid gap-12 py-14 lg:grid-cols-[190px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-8 space-y-4 border-l border-white/10 pl-4 text-xs text-slate-500">
              <p className="mb-5 font-mono uppercase tracking-widest text-slate-400">On this page</p>
              <a className="block hover:text-emerald-300" href="#system">System overview</a>
              <a className="block hover:text-emerald-300" href="#architecture">Architecture</a>
              <a className="block hover:text-emerald-300" href="#implementation">Implementation</a>
              <a className="block hover:text-emerald-300" href="#validation">Testing & debugging</a>
              <a className="block hover:text-emerald-300" href="#next-steps">Next iteration</a>
            </div>
          </aside>

          <div className="min-w-0 space-y-20">
            <section id="system" className="scroll-mt-10">
              <SectionLabel index="01" label="System overview" />
              <div className="grid gap-8 xl:grid-cols-[1fr_.85fr]">
                <div>
                  <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Connecting remote operation with physical measurement.</h2>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">The project combined a tracked mobile platform with a custom arm designed to position a soil-moisture probe. A phone provided remote commands, while the embedded controller handled movement and sensor interaction.</p>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">The work crossed mechanical design, embedded programming and system integration. Field testing exposed practical constraints that were not obvious during initial assembly.</p>
                </div>
                <div className="border border-white/10 bg-[#101923]">
                  <div className="border-b border-white/10 px-5 py-4"><p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">System configuration</p></div>
                  <dl className="divide-y divide-white/[.07]">
                    {facts.map(([key, value]) => <div key={key} className="grid gap-2 px-5 py-3 sm:grid-cols-[125px_1fr]"><dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{key}</dt><dd className="text-sm text-slate-200">{value}</dd></div>)}
                  </dl>
                </div>
              </div>
            </section>

            <section id="architecture" className="scroll-mt-10">
              <SectionLabel index="02" label="System architecture" />
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">A command-to-measurement pipeline.</h2>
                <p className="max-w-sm text-xs leading-6 text-slate-500">Conceptual system flow based on the group prototype; not a circuit or wiring diagram.</p>
              </div>
              <div className="mt-8 border border-white/10 bg-[#101923]">
                {stages.map((stage, i) => <div key={stage.id} className="grid gap-3 border-b border-white/[.07] px-5 py-5 last:border-0 md:grid-cols-[54px_190px_1fr] md:items-center md:px-7">
                  <span className="font-mono text-xs text-emerald-300">{stage.id}</span>
                  <h3 className="text-sm font-semibold text-slate-100">{stage.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{stage.detail}</p>
                </div>)}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="border-l-2 border-emerald-300/60 bg-white/[.025] px-4 py-4"><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Input</p><p className="mt-2 text-sm text-slate-200">Phone commands</p></div>
                <div className="border-l-2 border-emerald-300/60 bg-white/[.025] px-4 py-4"><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Processing</p><p className="mt-2 text-sm text-slate-200">UART + controller logic</p></div>
                <div className="border-l-2 border-emerald-300/60 bg-white/[.025] px-4 py-4"><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Output</p><p className="mt-2 text-sm text-slate-200">Actuation + sensor feedback</p></div>
              </div>
            </section>

            <section id="implementation" className="scroll-mt-10">
              <SectionLabel index="03" label="Implementation details" />
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Mechanical design meets embedded control.</h2>
              <div className="mt-8 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
                <div>
                  <h3 className="text-lg font-semibold">Arm design and fabrication</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">The two-segment arm was modelled in Fusion 360 and fabricated using 3D printing. Two positional servos drove coordinated movement to lower and position the probe. A third rotation servo was mounted but remained disabled in the tested configuration.</p>
                  <div className="mt-6 border border-white/10 bg-[#101923] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Mechanical components</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      <li>— Two-segment printed arm</li>
                      <li>— Two coordinated positional servos</li>
                      <li>— Soil-moisture probe mount</li>
                      <li>— Tracked mobile chassis</li>
                    </ul>
                  </div>
                </div>
                <figure className="border border-white/10 bg-[#101923]">
                  <div className="relative aspect-[4/3]">
                    <Image src="/projects/soil-components.png" alt="Electronic and mechanical components used in the robot prototype" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-contain p-4" />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-slate-500">Prototype components · Fig. 02</figcaption>
                </figure>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-semibold">Embedded communication and control</h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">The phone communicated with the Romeo V1 controller through the HC-08 Bluetooth module. The module used a UART serial connection. The controller translated incoming commands into base movement and servo actions, while the moisture sensor supplied an analog measurement for feedback.</p>
              </div>
            </section>

            <section id="validation" className="scroll-mt-10">
              <SectionLabel index="04" label="Testing and debugging" />
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Integration issues found through testing.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">Bringing the electronics and mechanical assembly together surfaced practical issues across serial communication, firmware upload, motion control and power delivery.</p>
              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {engineeringNotes.map((note, i) => <article key={note.title} className="grid gap-4 py-6 md:grid-cols-[150px_1fr_1fr] md:gap-8">
                  <div><span className="font-mono text-[10px] text-emerald-300">ISSUE 0{i + 1}</span><p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">{note.area}</p></div>
                  <div><h3 className="text-sm font-semibold text-slate-100">{note.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{note.problem}</p></div>
                  <div><p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Resolution / finding</p><p className="mt-2 text-sm leading-6 text-slate-300">{note.response}</p></div>
                </article>)}
              </div>
              <p className="mt-5 text-xs leading-6 text-slate-500">The prototype was also tested outdoors in winter conditions. The tests helped identify limitations in probe insertion, printed-part durability and battery-powered servo stability.</p>
            </section>

            <section id="next-steps" className="scroll-mt-10">
              <SectionLabel index="05" label="Engineering reflection" />
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">What the next iteration should improve.</h2>
              <div className="mt-7 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
                <div className="bg-[#0e1720] p-5"><p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">01 / Mechanical</p><h3 className="mt-3 font-semibold">Redesign the probe mechanism</h3><p className="mt-2 text-sm leading-6 text-slate-400">Explore a vertical slider and reinforce the arm so the probe can be inserted more consistently into harder soil.</p></div>
                <div className="bg-[#0e1720] p-5"><p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">02 / Electrical</p><h3 className="mt-3 font-semibold">Improve power stability</h3><p className="mt-2 text-sm leading-6 text-slate-400">Investigate servo jitter under battery power and validate the supply under movement load.</p></div>
                <div className="bg-[#0e1720] p-5"><p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">03 / Sensing</p><h3 className="mt-3 font-semibold">Extend measurement capability</h3><p className="mt-2 text-sm leading-6 text-slate-400">Evaluate additional sensors to capture more information about the inspection environment.</p></div>
                <div className="bg-[#0e1720] p-5"><p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">04 / Autonomy</p><h3 className="mt-3 font-semibold">Reduce manual operation</h3><p className="mt-2 text-sm leading-6 text-slate-400">Explore autonomous movement as a future extension of the remotely controlled prototype.</p></div>
              </div>
            </section>

            <footer className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
              <div><p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">End of case study</p><p className="mt-2 text-sm text-slate-300">Soil Moisture Inspection Robot · Group project</p></div>
              <Link href="/#work" className="text-sm text-emerald-300 transition-colors hover:text-white">← Back to selected work</Link>
            </footer>
          </div>
        </div>
      </div>
    </main>
  )
}
