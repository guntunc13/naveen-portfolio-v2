import { useEffect, useState } from 'react'

/**
 * Decides whether to render the WebGL scene.
 * Falls back to a static gradient when: the user prefers reduced motion,
 * WebGL is unavailable, the device is low-powered or phone-sized, or data-saver is on.
 */
export function useCan3D() {
  const [can, setCan] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const evaluate = () => {
      if (reduce.matches) return setCan(false)
      // Phones get the static gradient: saves battery and keeps scrolling smooth.
      if (window.innerWidth < 768) return setCan(false)
      const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
      if (nav.connection?.saveData) return setCan(false)
      if ((nav.hardwareConcurrency ?? 8) < 4) return setCan(false)
      if ((nav.deviceMemory ?? 8) < 4) return setCan(false)
      try {
        const c = document.createElement('canvas')
        const gl = c.getContext('webgl2') || c.getContext('webgl')
        if (!gl) return setCan(false)
      } catch {
        return setCan(false)
      }
      setCan(true)
    }
    // Defer until the browser is idle so 3D never delays first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    let id = 0
    const schedule = () => {
      id = w.requestIdleCallback ? w.requestIdleCallback(evaluate, { timeout: 2500 }) : window.setTimeout(evaluate, 800)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    reduce.addEventListener('change', evaluate)
    return () => {
      reduce.removeEventListener('change', evaluate)
      window.removeEventListener('load', schedule)
      if (!w.requestIdleCallback) clearTimeout(id)
    }
  }, [])

  return can
}
