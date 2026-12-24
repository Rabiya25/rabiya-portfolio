import Image from 'next/image'
import Link from 'next/link'

const TAGS = ['Embedded Systems', 'Bluetooth', 'Sensors', 'Servo Motors', '3D Printing']

const PROCESS = [
  'Assemble the robot and test basic movement',
  'Research and test the sensors',
  'Test the servo motors',
  'Design the robot arm',
  'Model custom parts with Fusion 360',
  '3D print the arm components',
  'Assemble the arm and attach it to the robot',
  'Adjust the arm angles',
  'Test the soil moisture sensor',
  'Program the final microcontroller code',
]

const COMPONENTS = [
  'Soil moisture sensor',
  'Bluetooth module',
  'Servo motors',
  'Output module',
  'Connecting wires',
  'Custom 3D parts',
]

export default function SoilInspectionPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-8 md:pt-12">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span> BACK TO SELECTED WORK
        </Link>

        <header className="relative mt-12 overflow-hidden rounded-3xl border border-border bg-card/40">
          <div className="grid lg:grid-cols-[.9fr_1.1fr]">
            <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
              <p className="font-mono text-[10px] tracking-[.22em] text-accent">
                REALTIME SYSTEMS · M.SC. SOFTWARE ENGINEERING · WS 2023/24
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
                Soil Moisture
                <span className="block text-muted-foreground">Inspection Robot</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
                A mobile prototype designed to measure soil moisture and transmit sensor data,
                combining Bluetooth remote control, embedded sensing and a servo-driven inspection arm.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {TAGS.map((tag) => (
                  <span key={tag} className="rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] text-foreground/75">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative min-h-[280px] border-t border-border lg:min-h-[560px] lg:border-l lg:border-t-0">
              <Image
                src="/projects/soil-robot-showcase.png"
                alt="Soil Moisture Inspection Robot prototype"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/45 px-3 py-2 font-mono text-[10px] text-white backdrop-blur">
                PHYSICAL PROTOTYPE · WS 2023/24
              </div>
            </div>
          </div>
        </header>

        <section aria-label="Project overview" className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          <div className="bg-card/70 p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-[.16em] text-muted-foreground">CONTROL</p>
            <p className="mt-2 text-lg font-medium">Phone · Bluetooth</p>
            <p className="mt-1 text-xs text-muted-foreground">Remote movement commands</p>
          </div>
          <div className="bg-card/70 p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-[.16em] text-muted-foreground">MECHANISM</p>
            <p className="mt-2 text-lg font-medium">3 servo motors</p>
            <p className="mt-1 text-xs text-muted-foreground">Articulated sensor arm</p>
          </div>
          <div className="bg-card/70 p-5 md:p-6">
            <p className="font-mono text-[10px] tracking-[.16em] text-muted-foreground">SENSING</p>
            <p className="mt-2 text-lg font-medium">Soil moisture</p>
            <p className="mt-1 text-xs text-muted-foreground">Reading transmitted to the connected device</p>
          </div>
        </section>

        <section className="mt-24 grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <p className="font-mono text-xs tracking-[.18em] text-accent">01 / THE IDEA</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Bringing soil measurements closer to the field.
            </h2>
          </div>
          <div className="max-w-2xl space-y-4 text-sm leading-7 text-muted-foreground md:text-base">
            <p>
              The project explored a mobile robot that could take soil measurements and provide
              farmers with real-time data. The prototype brought together a mobile platform,
              a remotely controlled arm and a soil moisture sensor.
            </p>
            <p>
              The goal was to demonstrate the core concept with a physical build and create
              a foundation for further iterations of the design and its capabilities.
            </p>
          </div>
        </section>

        <section className="mt-24">
          <div className="mb-9 grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end md:gap-16">
            <div>
              <p className="font-mono text-xs tracking-[.18em] text-accent">02 / HOW IT WORKS</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Three parts working as one system.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              The phone provides remote control, the robot arm positions the probe, and the
              moisture sensor sends its reading back to the connected device.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <article className="rounded-2xl border border-border bg-card/40 p-6">
              <p className="font-mono text-[10px] tracking-[.16em] text-accent">01 · COMMAND</p>
              <h3 className="mt-4 text-xl font-semibold">Bluetooth control</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                A phone sends movement commands to drive the robot forward, backward, left and right.
              </p>
            </article>
            <article className="rounded-2xl border border-border bg-card/40 p-6">
              <p className="font-mono text-[10px] tracking-[.16em] text-accent">02 · POSITION</p>
              <h3 className="mt-4 text-xl font-semibold">Servo-driven arm</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Three servo motors provide movement for the articulated arm that positions the soil sensor.
              </p>
            </article>
            <article className="rounded-2xl border border-border bg-card/40 p-6">
              <p className="font-mono text-[10px] tracking-[.16em] text-accent">03 · MEASURE</p>
              <h3 className="mt-4 text-xl font-semibold">Moisture sensing</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                The sensor differentiates between moisture levels and transmits the resulting value
                to the connected device.
              </p>
            </article>
          </div>
          <div className="mt-4 rounded-2xl border border-border bg-background p-5 md:p-7">
            <p className="font-mono text-[10px] tracking-[.16em] text-muted-foreground">SYSTEM FLOW</p>
            <div className="mt-5 grid items-center gap-3 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <div className="rounded-xl border border-border bg-card/50 px-4 py-5">
                <p className="font-mono text-[10px] text-muted-foreground">INPUT</p>
                <p className="mt-2 font-medium">Phone</p>
              </div>
              <span className="font-mono text-xs text-accent" aria-hidden="true">→</span>
              <div className="rounded-xl border border-border bg-card/50 px-4 py-5">
                <p className="font-mono text-[10px] text-muted-foreground">CONNECTION</p>
                <p className="mt-2 font-medium">Bluetooth</p>
              </div>
              <span className="font-mono text-xs text-accent" aria-hidden="true">→</span>
              <div className="rounded-xl border border-border bg-card/50 px-4 py-5">
                <p className="font-mono text-[10px] text-muted-foreground">ROBOT</p>
                <p className="mt-2 font-medium">Movement · Arm · Sensor</p>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Conceptual system overview based on the implemented prototype.
            </p>
          </div>
        </section>

        <section className="mt-24 grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <p className="font-mono text-xs tracking-[.18em] text-accent">03 / HARDWARE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              The components behind the prototype.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Electronic components were combined with custom 3D-printed parts designed for the robot arm.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card/30">
            <div className="relative aspect-[4/3]">
              <Image
                src="/projects/soil-components.png"
                alt="Electronic and mechanical components used in the soil inspection robot"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-contain p-3"
              />
            </div>
            <div className="grid grid-cols-2 border-t border-border sm:grid-cols-3">
              {COMPONENTS.map((component) => (
                <div key={component} className="border-b border-r border-border px-4 py-3 text-xs text-muted-foreground last:border-r-0">
                  {component}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-24">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
            <div>
              <p className="font-mono text-xs tracking-[.18em] text-accent">04 / BUILD PROCESS</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                From initial tests to an assembled robot.
              </h2>
            </div>
            <ol className="divide-y divide-border border-y border-border">
              {PROCESS.map((step, index) => (
                <li key={step} className="flex gap-5 py-4">
                  <span className="font-mono text-[10px] text-accent">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-sm leading-6 text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-24 grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs tracking-[.18em] text-accent">05 / TESTING & CHALLENGES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              What we learned from the physical build.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Building and testing the prototype exposed mechanical and electrical limitations
              that informed ideas for the next iteration.
            </p>
          </div>
          <div className="space-y-3">
            <article className="rounded-2xl border border-border p-5">
              <h3 className="font-semibold">Structural durability</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Some 3D-printed parts were breaking apart and needed a stronger design.
              </p>
            </article>
            <article className="rounded-2xl border border-border p-5">
              <h3 className="font-semibold">Sensor insertion force</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The arm could not provide enough force to insert the sensor into hard soil.
              </p>
            </article>
            <article className="rounded-2xl border border-border p-5">
              <h3 className="font-semibold">Servo stability</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The servo motors experienced jitter when powered by the battery.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-border bg-card/40 p-7 md:p-10">
          <p className="font-mono text-[10px] tracking-[.18em] text-accent">NEXT ITERATION</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
            Improving the sensing mechanism.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
            Future ideas included reinforcing and redesigning the arm, introducing a vertical slider
            for direct sensor movement, and adding additional sensors to enable autonomous movement
            through a field.
          </p>
        </section>

        <footer className="mt-24 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[.16em] text-muted-foreground">REALTIME SYSTEMS · WS 2023/24</p>
            <p className="mt-2 text-lg font-medium">Soil Moisture Inspection Robot</p>
          </div>
          <Link href="/#work" className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground">
            Back to selected work <span aria-hidden="true">↗</span>
          </Link>
        </footer>
      </div>
    </main>
  )
}
