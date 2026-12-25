import { useEffect, useRef, useState } from 'react'
import { initWave } from '../lib/wave3d'

// three.js is loaded on demand so it never blocks the first paint.
export default function Wave3D({ fallback }) {
  const ref = useRef(null)
  const [ok, setOk] = useState(true)
  useEffect(() => {
    let stop = null, cancelled = false
    import('three').then((THREE) => {
      if (cancelled || !ref.current) return
      stop = initWave(ref.current, THREE)
      if (!stop) setOk(false)
    }).catch(() => setOk(false))
    return () => { cancelled = true; if (stop) stop() }
  }, [])
  return ok ? <div className="wave3d"><canvas ref={ref} role="img" aria-label="Animated 3D sound wave" /></div> : fallback
}
