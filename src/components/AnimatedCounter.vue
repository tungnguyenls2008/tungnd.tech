<template>
  <div ref="counterElement" class="counter-card card border-0 shadow-sm h-100">
    <div class="card-body text-center">
      <div class="counter-icon display-4 mb-3">{{ icon }}</div>
      <div class="counter-number" :style="{ color: '#efc940' }">
        <span>{{ displayValue }}</span
        >{{ suffix }}
      </div>
      <div class="counter-label text-muted">{{ label }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  targetValue: {
    type: Number,
    required: true,
  },
  duration: {
    type: Number,
    default: 2000,
  },
  label: {
    type: String,
    required: true,
  },
  suffix: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: '',
  },
  delay: {
    type: Number,
    default: 0,
  },
})

const counterElement = ref(null)
const numberElement = ref(null)
const displayValue = ref(0)
let observer = null
let animationId = null
let hasAnimated = false

const animateCounter = () => {
  if (hasAnimated) return

  hasAnimated = true
  const startTime = Date.now()
  const startValue = 0
  const endValue = props.targetValue
  const duration = props.duration

  const updateCounter = () => {
    const currentTime = Date.now()
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    // Easing function for smooth animation
    const easeOutCubic = 1 - Math.pow(1 - progress, 3)

    displayValue.value = Math.floor(startValue + (endValue - startValue) * easeOutCubic)

    if (progress < 1) {
      animationId = requestAnimationFrame(updateCounter)
    }
  }

  setTimeout(() => {
    updateCounter()
  }, props.delay)
}

onMounted(() => {
  // Intersection Observer for triggering animation when element comes into view
  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter()
        }
      })
    },
    { threshold: 0.5 }
  )

  if (counterElement.value) {
    observer.observe(counterElement.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})
</script>

<style scoped>
.counter-card {
  transition: all 0.3s ease;
  border-radius: 16px !important;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

.counter-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
}

.counter-number {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.counter-label {
  font-size: 0.95rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.counter-icon {
  transition: transform 0.3s ease;
}

.counter-card:hover .counter-icon {
  transform: scale(1.1);
}

@media (max-width: 768px) {
  .counter-card {
    margin-bottom: 1.5rem;
    padding: 0.5rem;
  }

  .counter-number {
    font-size: 2rem;
  }

  .counter-label {
    font-size: 0.85rem;
  }

  .counter-icon {
    font-size: 2.5rem !important;
  }
}

@media (max-width: 576px) {
  .counter-card {
    margin-bottom: 1rem;
  }

  .counter-number {
    font-size: 1.8rem;
  }

  .counter-label {
    font-size: 0.8rem;
    line-height: 1.2;
  }

  .counter-icon {
    font-size: 2rem !important;
  }
}
</style>
