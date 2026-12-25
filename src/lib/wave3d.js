// 3D sound-wave for the hero. Takes the THREE namespace so it works from npm or a CDN.
// Returns a cleanup function, or null if WebGL is unavailable (caller shows a fallback).
export function initWave(canvas, THREE) {
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
  let renderer
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }) } catch (e) { return null }
  const COLS = innerWidth < 700 ? 36 : 72, ROWS = 5, W = 15, D = 3.2, FOV = 38
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 2, 0.1, 100)
  scene.add(new THREE.AmbientLight(0xffffff, 0.8))
  const sun = new THREE.DirectionalLight(0xffffff, 0.9)
  sun.position.set(4, 8, 6)
  scene.add(sun)
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.17, 1, 0.17), new THREE.MeshLambertMaterial(), COLS * ROWS)
  const dark = new THREE.Color(0x1e4d3c), teal = new THREE.Color(0x2f7a6d), gold = new THREE.Color(0xe8a33d)
  const dummy = new THREE.Object3D()
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    mesh.setColorAt(r * COLS + c, r === ROWS - 1 ? gold : dark.clone().lerp(teal, r / (ROWS - 2)))
  }
  scene.add(mesh)
  let target = 0, current = 0, raf = 0, visible = true
  const layout = (t) => {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const env = Math.sin(Math.PI * c / (COLS - 1))
      const h = 0.25 + (Math.sin(c * 0.45 + t * 1.6 + r * 0.9) * 0.5 + 0.5) * (Math.sin(c * 0.13 - t * 0.7) * 0.5 + 0.85) * 2.6 * env
      dummy.position.set((c / (COLS - 1) - 0.5) * W, h / 2, (r / (ROWS - 1) - 0.5) * D)
      dummy.scale.set(1, h, 1)
      dummy.updateMatrix()
      mesh.setMatrixAt(r * COLS + c, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }
  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const dist = Math.max(11, (W * 0.58) / (Math.tan(FOV * Math.PI / 360) * camera.aspect))
    camera.position.set(0, dist * 0.42, dist)
    camera.lookAt(0, 0.5, 0)
    camera.updateProjectionMatrix()
    if (reduce) { layout(2); renderer.render(scene, camera) }
  }
  const move = (e) => { target = (e.clientX / innerWidth - 0.5) * 0.6 }
  const frame = (ms) => {
    current += (target - current) * 0.05
    mesh.rotation.y = current
    layout(ms / 1000)
    renderer.render(scene, camera)
    raf = requestAnimationFrame(frame)
  }
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    cancelAnimationFrame(raf)
    if (visible && !reduce) raf = requestAnimationFrame(frame)
  })
  io.observe(canvas)
  addEventListener('resize', resize)
  if (!reduce) addEventListener('pointermove', move)
  resize()
  return () => {
    cancelAnimationFrame(raf); io.disconnect()
    removeEventListener('resize', resize); removeEventListener('pointermove', move)
    renderer.dispose()
  }
}
