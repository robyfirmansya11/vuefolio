<template>
  <section
    class="hero relative flex min-h-[100svh] w-full items-center overflow-hidden bg-black px-5 pb-20 pt-28 sm:px-8"
  >
    <canvas
      ref="particleCanvas"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    ></canvas>
    <div class="hero-vignette pointer-events-none absolute inset-0"></div>

    <div class="content relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
      <div class="order-2 space-y-7 text-center lg:order-1 lg:text-left">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb829]">
          <span class="me-2 inline-block h-2 w-2 rounded-full bg-[#ffb829]"></span>
          {{ $t('hero.availability') }}
        </p>
        <div>
          <p class="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#9a9a9a]">
            {{ $t('hero.eyebrow') }}
          </p>
          <h1
            class="hero-title text-6xl font-normal leading-[0.94] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6.4rem]"
          >
            {{ $t('hero.title') }}<span class="text-[#8052ff]">.</span>
          </h1>
        </div>
        <p class="mx-auto max-w-xl text-xl font-normal leading-relaxed text-white sm:text-2xl lg:mx-0">
          {{ $t('hero.subtitle') }}
        </p>
        <p class="mx-auto max-w-xl text-base leading-8 text-[#bdbdbd] sm:text-lg lg:mx-0">
          {{ $t('hero.intro') }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">
          <RouterLink to="#contact" class="hero-primary-action">
            {{ $t('hero.contact_button') }} <span aria-hidden="true">↗</span>
          </RouterLink>
          <a href="/CV_Roby_Firmansyah.pdf" target="_blank" rel="noopener" class="hero-text-action">
            {{ $t('experience.download_button') }} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div class="flex justify-center gap-6 pt-1 text-sm uppercase tracking-[0.12em] lg:justify-start">
          <a
            :href="$t('hero.profiles.linkedin')"
            target="_blank"
            rel="noopener noreferrer"
            class="hero-social-link"
            aria-label="LinkedIn"
          >LinkedIn ↗</a>
          <a
            :href="$t('hero.profiles.github')"
            target="_blank"
            rel="noopener noreferrer"
            class="hero-social-link"
            aria-label="GitHub"
          >GitHub ↗</a>
        </div>
      </div>

      <div class="relative order-1 mx-auto w-full max-w-[390px] lg:order-2 lg:max-w-[430px]">
        <img
          src="/roby-firmansyah.png"
          :alt="$t('hero.name')"
          class="relative z-10 aspect-[4/5] w-full rounded-[24px] object-cover object-top"
        />
        <div class="mt-5 flex items-end justify-between gap-4">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a9a9a]">
            Jakarta, Indonesia
          </p>
          <p class="text-right text-sm text-[#bdbdbd]">
            <span class="text-2xl font-normal text-white">8<span class="text-[#8052ff]">+</span></span>
            {{ $t('hero.years') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

type Particle = {
  x: number
  y: number
  size: number
  phase: number
  color: string
  alpha: number
}

const particleCanvas = ref<HTMLCanvasElement | null>(null)
const palette = ['#8052ff', '#ffb829', '#15846e', '#d454e7', '#4099ff']
let frame = 0
let resizeObserver: ResizeObserver | undefined
let particles: Particle[] = []
let width = 0
let height = 0
let context: CanvasRenderingContext2D | null = null
let reducedMotion = false

function createParticles() {
  particles = Array.from({ length: 430 }, (_, index) => {
    const isConstellation = index < 320
    let x = Math.random()
    let y = Math.random()

    if (isConstellation) {
      const lobe = Math.random() > 0.48
      const centerX = lobe ? 0.78 : 0.91
      const centerY = 0.49
      const radius = Math.sqrt(Math.random())
      const angle = Math.random() * Math.PI * 2
      const radiusX = lobe ? 0.14 : 0.105
      const radiusY = lobe ? 0.24 : 0.19
      x = centerX + Math.cos(angle) * radius * radiusX
      y = centerY + Math.sin(angle) * radius * radiusY
    }

    return {
      x,
      y,
      size: isConstellation ? 1 + Math.random() * 1.8 : 0.7 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: isConstellation ? 0.55 + Math.random() * 0.4 : 0.16 + Math.random() * 0.25
    }
  })
}

function drawParticles(time = 0) {
  if (!context || !width || !height) return
  context.clearRect(0, 0, width, height)

  for (const particle of particles) {
    const drift = reducedMotion ? 0 : Math.sin(time * 0.00035 + particle.phase) * 5
    const x = particle.x * width + drift
    const y = particle.y * height + Math.cos(time * 0.00025 + particle.phase) * 4
    const size = particle.size

    context.beginPath()
    context.moveTo(x, y - size)
    context.lineTo(x + size * 0.9, y + size * 0.75)
    context.lineTo(x - size * 0.9, y + size * 0.75)
    context.closePath()
    context.strokeStyle = particle.color
    context.globalAlpha = particle.alpha
    context.lineWidth = 0.8
    context.stroke()
  }
  context.globalAlpha = 1
}

function animate(time: number) {
  drawParticles(time)
  if (!reducedMotion) frame = requestAnimationFrame(animate)
}

function resizeCanvas() {
  const canvas = particleCanvas.value
  if (!canvas) return
  const bounds = canvas.getBoundingClientRect()
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = bounds.width
  height = bounds.height
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  context = canvas.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  drawParticles()
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  createParticles()
  resizeCanvas()
  resizeObserver = new ResizeObserver(resizeCanvas)
  if (particleCanvas.value) resizeObserver.observe(particleCanvas.value)
  if (!reducedMotion) frame = requestAnimationFrame(animate)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  resizeObserver?.disconnect()
})
</script>

<style scoped>
.hero-title {
  text-wrap: balance;
}

.hero-vignette {
  background: radial-gradient(ellipse at 78% 48%, transparent 0%, rgb(0 0 0 / 10%) 40%, #000 82%);
}

.hero-primary-action {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0.75rem 1.3rem;
  border-radius: 9999px;
  background: #8052ff;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  transition: transform 180ms ease, background-color 180ms ease;
}

.hero-primary-action:hover {
  transform: translateY(-2px);
  background: #7041f3;
  color: #fff;
}

.hero-text-action,
.hero-social-link {
  color: #bdbdbd;
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
}

.hero-text-action:hover,
.hero-social-link:hover {
  color: #fff;
}

@media (max-width: 1023px) {
  .hero-vignette {
    background: linear-gradient(180deg, rgb(0 0 0 / 5%) 15%, #000 82%);
  }
}
</style>
