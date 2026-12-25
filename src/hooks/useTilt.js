import { useEffect } from 'react'

// 3D tilt on elements marked data-tilt="<max degrees>". Off for touch and reduced motion.
export default function useTilt() {
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const cleanups = [...document.querySelectorAll('[data-tilt]')].map((el) => {
      const k = Number(el.dataset.tilt)
      const move = (e) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(900px) rotateX(${(-y * k).toFixed(2)}deg) rotateY(${(x * k).toFixed(2)}deg)`
      }
      const reset = () => { el.style.transform = '' }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', reset)
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset) }
    })
    return () => cleanups.forEach((c) => c())
  }, [])
}
