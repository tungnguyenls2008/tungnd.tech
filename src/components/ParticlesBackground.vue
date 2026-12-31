<template>
  <canvas ref="canvasRef" class="particles-bg" aria-hidden="true"></canvas>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvasRef = ref(null)

// Soft watercolor palette matching the handwritten theme
const COLORS = ['#6B46C1', '#49C2DF', '#2EC774', '#F8AC3A', '#F36F8F']

// Physics tuning
const RESTITUTION = 0.92 // bounciness on collisions (slightly < 1 keeps it stable)
const MAX_SPEED = 2.6 // normal cruising cap
const FLEE_SPEED = 6 // higher cap while fleeing the pointer
const MIN_SPEED = 0.5
const REPEL_RADIUS = 140 // px around the pointer that pushes particles away
const REPEL_FORCE = 0.9

let ctx = null
let rafId = null
let particles = []
let width = 0
let height = 0
let dpr = 1
let running = true

// Pointer (mouse / touch) the particles try to avoid
const pointer = { x: 0, y: 0, active: false }

const random = (min, max) => Math.random() * (max - min) + min

const particleCount = () => {
  if (width < 600) return 16
  if (width < 1100) return 26
  return 38
}

const createParticle = () => {
  const radius = random(7, 24)
  // Randomized speed and direction
  const angle = random(0, Math.PI * 2)
  const speed = random(MIN_SPEED, MAX_SPEED * 0.7)
  return {
    x: random(radius, width - radius),
    y: random(radius, height - radius),
    radius,
    mass: radius * radius, // mass proportional to area
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: random(0.14, 0.42),
  }
}

const initParticles = () => {
  particles = Array.from({ length: particleCount() }, () => createParticle())
}

const resize = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = width * dpr
  canvas.height = height * dpr
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  initParticles()
}

const clampSpeed = (p, cap) => {
  const speed = Math.hypot(p.vx, p.vy)
  if (speed > cap) {
    const scale = cap / speed
    p.vx *= scale
    p.vy *= scale
  }
}

// Push a particle away from the pointer when it gets close
const applyPointerRepulsion = p => {
  if (!pointer.active) return false
  const dx = p.x - pointer.x
  const dy = p.y - pointer.y
  const dist = Math.hypot(dx, dy)
  if (dist >= REPEL_RADIUS || dist === 0) return false
  const strength = (1 - dist / REPEL_RADIUS) * REPEL_FORCE
  p.vx += (dx / dist) * strength
  p.vy += (dy / dist) * strength
  return true
}

// Elastic collision response between two circles
const resolveCollision = (a, b) => {
  const dx = b.x - a.x
  const dy = b.y - a.y
  let dist = Math.hypot(dx, dy)
  if (dist === 0) {
    dist = 0.01
  }
  const minDist = a.radius + b.radius
  if (dist >= minDist) return

  const nx = dx / dist
  const ny = dy / dist

  // Separate the overlapping particles (split by inverse mass)
  const overlap = minDist - dist
  const invMassA = 1 / a.mass
  const invMassB = 1 / b.mass
  const totalInv = invMassA + invMassB
  a.x -= nx * overlap * (invMassA / totalInv)
  a.y -= ny * overlap * (invMassA / totalInv)
  b.x += nx * overlap * (invMassB / totalInv)
  b.y += ny * overlap * (invMassB / totalInv)

  // Relative velocity along the collision normal
  const rvx = b.vx - a.vx
  const rvy = b.vy - a.vy
  const velAlongNormal = rvx * nx + rvy * ny
  if (velAlongNormal > 0) return // already separating

  const impulse = (-(1 + RESTITUTION) * velAlongNormal) / totalInv
  const ix = impulse * nx
  const iy = impulse * ny
  a.vx -= ix * invMassA
  a.vy -= iy * invMassA
  b.vx += ix * invMassB
  b.vy += iy * invMassB
}

const step = () => {
  // Integrate motion + bounce off the viewport edges
  for (const p of particles) {
    const fleeing = applyPointerRepulsion(p)
    if (fleeing) {
      clampSpeed(p, FLEE_SPEED)
    }

    p.x += p.vx
    p.y += p.vy

    if (p.x - p.radius < 0) {
      p.x = p.radius
      p.vx = Math.abs(p.vx)
    } else if (p.x + p.radius > width) {
      p.x = width - p.radius
      p.vx = -Math.abs(p.vx)
    }
    if (p.y - p.radius < 0) {
      p.y = p.radius
      p.vy = Math.abs(p.vy)
    } else if (p.y + p.radius > height) {
      p.y = height - p.radius
      p.vy = -Math.abs(p.vy)
    }
  }

  // Particle-to-particle collisions
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      resolveCollision(particles[i], particles[j])
    }
  }

  // Gently bleed off excess speed so fleeing particles settle back to a calm drift
  for (const p of particles) {
    const speed = Math.hypot(p.vx, p.vy)
    if (speed > MAX_SPEED) {
      const eased = MAX_SPEED + (speed - MAX_SPEED) * 0.94
      const scale = Math.min(eased, FLEE_SPEED) / speed
      p.vx *= scale
      p.vy *= scale
    }
  }
}

const draw = () => {
  ctx.clearRect(0, 0, width, height)
  for (const p of particles) {
    ctx.beginPath()
    ctx.globalAlpha = p.alpha
    ctx.fillStyle = p.color
    ctx.shadowColor = p.color
    ctx.shadowBlur = p.radius * 1.4
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  ctx.shadowBlur = 0
}

const loop = () => {
  if (!running) return
  step()
  draw()
  rafId = requestAnimationFrame(loop)
}

const handleVisibility = () => {
  running = !document.hidden
  if (running) {
    loop()
  } else if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

const onPointerMove = e => {
  const point = e.touches && e.touches.length ? e.touches[0] : e
  pointer.x = point.clientX
  pointer.y = point.clientY
  pointer.active = true
}

const onPointerLeave = () => {
  pointer.active = false
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  ctx = canvas.getContext('2d')
  resize()
  window.addEventListener('resize', resize, { passive: true })
  document.addEventListener('visibilitychange', handleVisibility)
  window.addEventListener('mousemove', onPointerMove, { passive: true })
  window.addEventListener('mouseout', onPointerLeave, { passive: true })
  window.addEventListener('touchstart', onPointerMove, { passive: true })
  window.addEventListener('touchmove', onPointerMove, { passive: true })
  window.addEventListener('touchend', onPointerLeave, { passive: true })
  window.addEventListener('touchcancel', onPointerLeave, { passive: true })
  loop()
})

onBeforeUnmount(() => {
  running = false
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', handleVisibility)
  window.removeEventListener('mousemove', onPointerMove)
  window.removeEventListener('mouseout', onPointerLeave)
  window.removeEventListener('touchstart', onPointerMove)
  window.removeEventListener('touchmove', onPointerMove)
  window.removeEventListener('touchend', onPointerLeave)
  window.removeEventListener('touchcancel', onPointerLeave)
})
</script>

<style scoped>
.particles-bg {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
</style>
