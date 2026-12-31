<template>
  <Transition name="scroll-top">
    <button
      v-if="isVisible"
      class="floating-btn scroll-to-top-btn"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <span class="scroll-icon">↑</span>
    </button>
  </Transition>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { smoothScrollTo } from '@/composables/useSmoothScroll'

const isVisible = ref(false)

const checkScroll = () => {
  if (typeof window !== 'undefined') {
    isVisible.value = window.scrollY > 300
  }
}

const scrollToTop = () => {
  smoothScrollTo(0)
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', checkScroll, { passive: true })
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', checkScroll)
  }
})
</script>

<style scoped>
.floating-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
}

.scroll-to-top-btn {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
}

.scroll-to-top-btn:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #5a67d8, #553c9a);
  box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
}

.scroll-icon {
  line-height: 1;
}

.scroll-top-enter-active,
.scroll-top-leave-active {
  transition: all 0.3s ease;
}

.scroll-top-enter-from,
.scroll-top-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.8);
}

@media (max-width: 768px) {
  .floating-btn {
    bottom: 10px;
    right: 10px;
  }

  .scroll-to-top-btn {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }
}
</style>
