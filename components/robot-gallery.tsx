'use client'

import { useState } from 'react'
import Image from 'next/image'

const PHOTOS = [['snow-1', 'Field test'], ['snow-2', 'Probe in the ground'], ['hero', 'Robot in the snow'], ['arm', '3D-printed arm'], ['sensor', 'Sensor tip'], ['build-1', 'Base assembly'], ['build-2', 'Shoulder servo'], ['build-3', 'Elbow servo'], ['wiring', 'Wiring diagram'], ['terminal', 'Bluetooth log']]

export function RobotGallery() {
  const [i, setI] = useState(0)
  const [name, caption] = PHOTOS[i]
  return <figure>
    <div className="relative h-[420px] bg-card"><Image src={`/projects/robot/rts-${name}.webp`} alt={caption} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-contain" /></div>
    <figcaption className="mt-2 text-sm text-muted-foreground">{caption}. Team project with Jannik Faas.</figcaption>
    <div className="mt-3 flex gap-2 overflow-x-auto">{PHOTOS.map(([n, c], k) => <button key={n} onClick={() => setI(k)} aria-label={c} aria-pressed={k === i} className={`relative h-16 w-20 shrink-0 border-2 ${k === i ? 'border-accent' : 'border-border'}`}><Image src={`/projects/robot/rts-${n}.webp`} alt="" fill sizes="80px" className="object-cover" /></button>)}</div>
  </figure>
}
