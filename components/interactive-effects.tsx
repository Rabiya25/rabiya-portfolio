'use client'

import { useEffect } from 'react'

export function InteractiveEffects() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'))
    const cleanups = cards.map(card => {
      const move = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width
        const y = (event.clientY - rect.top) / rect.height
        const rotateY = (x - 0.5) * 5
        const rotateX = (0.5 - y) * 5
        card.style.setProperty('--pointer-x', `${x * 100}%`)
        card.style.setProperty('--pointer-y', `${y * 100}%`)
        card.style.setProperty('--tilt-x', `${rotateX}deg`)
        card.style.setProperty('--tilt-y', `${rotateY}deg`)
      }
      const leave = () => {
        card.style.setProperty('--tilt-x', '0deg')
        card.style.setProperty('--tilt-y', '0deg')
        card.style.setProperty('--pointer-x', '50%')
        card.style.setProperty('--pointer-y', '50%')
      }
      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', leave)
      return () => {
        card.removeEventListener('pointermove', move)
        card.removeEventListener('pointerleave', leave)
      }
    })
    return () => cleanups.forEach(cleanup => cleanup())
  }, [])

  return null
}
