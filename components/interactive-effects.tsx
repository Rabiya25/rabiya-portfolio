'use client'

import { useEffect } from 'react'

export function InteractiveEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    // Reveal content as it enters the viewport.
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>(
      'main section > div > *, main section article, main section h2'
    ))
    if (reducedMotion) {
      revealTargets.forEach(target => target.classList.add('is-visible'))
    } else if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
      revealTargets.forEach(target => {
        target.classList.add('scroll-reveal')
        observer.observe(target)
      })
    }

    // Reading progress and global pointer spotlight.
    let frame = 0
    const updateScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const root = document.documentElement
        const range = root.scrollHeight - window.innerHeight
        const progress = range > 0 ? window.scrollY / range : 0
        root.style.setProperty('--reading-progress', String(progress))
      })
    }
    const updatePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`)
    }
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    updateScroll()
    if (finePointer && !reducedMotion) window.addEventListener('pointermove', updatePointer, { passive: true })

    // Gentle magnetic response for primary calls to action.
    const magnets = finePointer && !reducedMotion
      ? Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
      : []
    const cleanups = magnets.map(element => {
      const move = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect()
        const dx = (event.clientX - rect.left - rect.width / 2) / rect.width
        const dy = (event.clientY - rect.top - rect.height / 2) / rect.height
        element.style.transform = `translate(${dx * 7}px, ${dy * 5}px)`
      }
      const leave = () => { element.style.transform = '' }
      element.addEventListener('pointermove', move)
      element.addEventListener('pointerleave', leave)
      return () => {
        element.removeEventListener('pointermove', move)
        element.removeEventListener('pointerleave', leave)
      }
    })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
      window.removeEventListener('pointermove', updatePointer)
      cleanups.forEach(cleanup => cleanup())
    }
  }, [])

  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <div className="pointer-trail" aria-hidden="true" />
      <div className="pointer-aura" aria-hidden="true" />
    </>
  )
}
