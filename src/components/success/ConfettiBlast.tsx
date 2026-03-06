'use client'

import { useEffect } from 'react'
import confetti from 'canvas-confetti'

export function ConfettiBlast() {
  useEffect(() => {
    const duration = 3500
    const end = Date.now() + duration

    const colors = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#f472b6', '#34d399']

    function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    // Initial big burst
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    })

    // Then sides
    requestAnimationFrame(frame)
  }, [])

  return null
}
