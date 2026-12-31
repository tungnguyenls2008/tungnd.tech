<template>
  <section id="architecture" class="text-section architecture-section">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="text-section__heading section-size--small">{{ $t('nav.architecture') }}</h2>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-8 offset-lg-2">
          <h3 class="text-section__title text-center">{{ $t('architecture.title') }}</h3>
          <p class="lead text-center mb-4">{{ $t('architecture.description') }}</p>
        </div>
      </div>

      <div class="row justify-content-center mb-4 craft-reveal">
        <div class="col-lg-10">
          <div class="arch-facts">
            <div v-for="fact in facts" :key="fact.labelKey" class="arch-fact">
              <strong>{{ fact.value }}</strong>
              <span>{{ $t(fact.labelKey) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="row justify-content-center mb-4">
        <div class="col-lg-11">
          <div class="arch-panel">
            <div class="flow-toolbar">
              <span class="flow-hint">
                <i class="fas fa-hand-pointer" aria-hidden="true"></i>
                {{ $t('architecture.tapHint') }}
              </span>
              <div class="flow-legend">
                <span class="flow-legend__item">
                  <span class="flow-legend__line flow-legend__line--flow"></span>
                  {{ $t('architecture.legendFlow') }}
                </span>
                <span class="flow-legend__item">
                  <span class="flow-legend__line flow-legend__line--support"></span>
                  {{ $t('architecture.legendSupport') }}
                </span>
              </div>
            </div>

            <div class="flow-scroll">
              <div class="flow-canvas">
                <svg
                  class="flow-svg"
                  viewBox="0 0 1120 570"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="arch-arrow"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M0,0 L10,5 L0,10 z" fill="var(--t-accent, #6b46c1)" />
                    </marker>
                  </defs>
                  <g v-for="(edge, index) in edges" :key="index">
                    <path
                      :d="edge.d"
                      class="flow-edge"
                      :class="{ 'is-dashed': edge.dashed }"
                      marker-end="url(#arch-arrow)"
                    />
                    <path
                      v-if="!edge.dashed"
                      :d="edge.d"
                      class="flow-edge-pulse"
                      :style="{ animationDelay: index * 0.35 + 's' }"
                    />
                  </g>
                </svg>

                <button
                  v-for="node in layout"
                  :key="node.key"
                  type="button"
                  class="flow-node"
                  :class="{ 'is-active': activeKey === node.key }"
                  :style="nodeStyle(node)"
                  :aria-pressed="activeKey === node.key"
                  :aria-expanded="activeKey === node.key"
                  aria-haspopup="dialog"
                  @click.stop="openNode(node, $event)"
                >
                  <span class="flow-node__icon">
                    <i :class="nodes[node.key].icon" aria-hidden="true"></i>
                  </span>
                  <span class="flow-node__text">
                    <strong>{{ $t(nodes[node.key].titleKey) }}</strong>
                    <small>{{ $t(nodes[node.key].subKey) }}</small>
                  </span>
                </button>

                <span
                  v-for="(edge, index) in edges"
                  :key="'label-' + index"
                  class="flow-edge-label"
                  :style="edgeLabelStyle(edge)"
                >
                  {{ $t(edge.labelKey) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row justify-content-center">
        <div class="col-lg-10">
          <div class="arch-footnote">
            <p>
              <i class="fas fa-circle-info" aria-hidden="true"></i>
              {{ $t('architecture.footnote') }}
            </p>
            <div class="arch-footnote__actions">
              <a
                class="button button--primary arch-repo-btn"
                href="https://github.com/tungnguyenls2008/doantu-v2"
                target="_blank"
                rel="noopener"
              >
                <i class="fab fa-github me-2" aria-hidden="true"></i>
                {{ $t('architecture.repoButton') }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <!-- Desktop: anchored popover beside the clicked node -->
      <Transition name="node-popover">
        <div
          v-if="activeKey && !isMobile"
          ref="popoverEl"
          class="node-popover"
          :class="`is-${popoverPos.placement}`"
          :style="{ left: popoverPos.left + 'px', top: popoverPos.top + 'px' }"
          role="dialog"
          :aria-label="$t(nodes[activeKey].titleKey)"
          @click.stop
        >
          <span
            class="node-popover__arrow"
            :style="{ left: popoverPos.arrowLeft + 'px' }"
            aria-hidden="true"
          ></span>
          <button
            type="button"
            class="node-popover__close"
            :aria-label="$t('architecture.closeNode')"
            @click="closeNode"
          >
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
          <div class="node-popover__head">
            <span class="node-popover__icon">
              <i :class="nodes[activeKey].icon" aria-hidden="true"></i>
            </span>
            <div>
              <h5>{{ $t(nodes[activeKey].titleKey) }}</h5>
              <span class="node-popover__sub">{{ $t(nodes[activeKey].subKey) }}</span>
            </div>
          </div>
          <p>{{ $t(nodes[activeKey].descKey) }}</p>
          <div class="node-popover__stack">
            <span v-for="tag in nodes[activeKey].stack" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </Transition>

      <!-- Mobile: bottom sheet (easier than an anchored popover on small screens) -->
      <Transition name="node-sheet">
        <div
          v-if="activeKey && isMobile"
          class="node-sheet-backdrop"
          data-lenis-prevent
          @click.self="closeNode"
        >
          <div
            class="node-sheet"
            role="dialog"
            aria-modal="true"
            :aria-label="$t(nodes[activeKey].titleKey)"
            data-lenis-prevent
          >
            <div class="node-sheet__handle" aria-hidden="true"></div>
            <button
              type="button"
              class="node-popover__close"
              :aria-label="$t('architecture.closeNode')"
              @click="closeNode"
            >
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
            <div class="node-popover__head">
              <span class="node-popover__icon">
                <i :class="nodes[activeKey].icon" aria-hidden="true"></i>
              </span>
              <div>
                <h5>{{ $t(nodes[activeKey].titleKey) }}</h5>
                <span class="node-popover__sub">{{ $t(nodes[activeKey].subKey) }}</span>
              </div>
            </div>
            <p>{{ $t(nodes[activeKey].descKey) }}</p>
            <div class="node-popover__stack">
              <span v-for="tag in nodes[activeKey].stack" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, nextTick } from 'vue'

const VIEW_W = 1120
const VIEW_H = 570

const activeKey = ref(null)
const isMobile = ref(typeof window !== 'undefined' ? window.innerWidth < 768 : false)
const popoverEl = ref(null)
const popoverPos = reactive({ left: 0, top: 0, placement: 'bottom', arrowLeft: 0 })
let anchorRect = null

const facts = [
  { value: '17', labelKey: 'architecture.factContainers' },
  { value: '5', labelKey: 'architecture.factNetworks' },
  { value: '7', labelKey: 'architecture.factRuntimes' },
  { value: '3', labelKey: 'architecture.factAiProviders' },
]

const layout = [
  { key: 'client', x: 452, y: 20, w: 216, h: 58 },
  { key: 'nginx', x: 322, y: 122, w: 216, h: 58 },
  { key: 'certbot', x: 640, y: 122, w: 190, h: 58 },
  { key: 'frontend', x: 30, y: 240, w: 220, h: 64 },
  { key: 'backend', x: 300, y: 240, w: 220, h: 64 },
  { key: 'ai', x: 570, y: 240, w: 220, h: 64 },
  { key: 'perf', x: 840, y: 240, w: 240, h: 64 },
  { key: 'worker', x: 300, y: 350, w: 220, h: 58 },
  { key: 'mysql', x: 30, y: 460, w: 220, h: 64 },
  { key: 'redis', x: 300, y: 460, w: 220, h: 64 },
  { key: 'minio', x: 570, y: 460, w: 220, h: 64 },
  { key: 'providers', x: 840, y: 460, w: 240, h: 64 },
]

// Orthogonal, labeled connectors — solid = request/data flow, dashed = TLS/support.
const edges = [
  {
    d: 'M560 78 V100 H430 V122',
    labelKey: 'architecture.edges.clientNginx',
    lx: 495,
    ly: 100,
  },
  {
    d: 'M640 151 H538',
    dashed: true,
    labelKey: 'architecture.edges.certbotNginx',
    lx: 589,
    ly: 151,
  },
  {
    d: 'M350 180 V212 H140 V240',
    labelKey: 'architecture.edges.nginxFrontend',
    lx: 245,
    ly: 212,
  },
  {
    d: 'M410 180 V240',
    labelKey: 'architecture.edges.nginxBackend',
    lx: 452,
    ly: 210,
  },
  {
    d: 'M470 180 V212 H680 V240',
    labelKey: 'architecture.edges.nginxAi',
    lx: 585,
    ly: 212,
  },
  {
    d: 'M510 180 V196 H960 V240',
    labelKey: 'architecture.edges.nginxPerf',
    lx: 770,
    ly: 196,
  },
  {
    d: 'M340 304 V340 H140 V460',
    labelKey: 'architecture.edges.backendMysql',
    lx: 240,
    ly: 340,
  },
  {
    d: 'M410 304 V350',
    labelKey: 'architecture.edges.backendWorker',
    lx: 462,
    ly: 326,
  },
  {
    d: 'M490 304 V340 H680 V460',
    labelKey: 'architecture.edges.backendMinio',
    lx: 585,
    ly: 340,
  },
  {
    d: 'M410 408 V460',
    labelKey: 'architecture.edges.workerRedis',
    lx: 462,
    ly: 434,
  },
  {
    d: 'M570 272 H550 V430 H410 V460',
    labelKey: 'architecture.edges.aiRedis',
    lx: 500,
    ly: 430,
  },
  {
    d: 'M740 304 V340 H960 V460',
    labelKey: 'architecture.edges.aiProviders',
    lx: 850,
    ly: 340,
  },
]

const nodeStyle = node => ({
  left: `${(node.x / VIEW_W) * 100}%`,
  top: `${(node.y / VIEW_H) * 100}%`,
  width: `${(node.w / VIEW_W) * 100}%`,
  height: `${(node.h / VIEW_H) * 100}%`,
})

const edgeLabelStyle = edge => ({
  left: `${(edge.lx / VIEW_W) * 100}%`,
  top: `${(edge.ly / VIEW_H) * 100}%`,
})

const nodes = {
  client: {
    icon: 'fas fa-user',
    titleKey: 'architecture.nodes.client.title',
    subKey: 'architecture.nodes.client.sub',
    descKey: 'architecture.nodes.client.desc',
    stack: ['HTTPS 443', 'SPA / API / AI chat', 'Mobile & desktop'],
  },
  nginx: {
    icon: 'fas fa-shield-halved',
    titleKey: 'architecture.nodes.nginx.title',
    subKey: 'architecture.nodes.nginx.sub',
    descKey: 'architecture.nodes.nginx.desc',
    stack: ['Nginx 1.25', 'Reverse proxy', 'Gzip + security headers', 'Docker networks'],
  },
  certbot: {
    icon: 'fas fa-certificate',
    titleKey: 'architecture.nodes.certbot.title',
    subKey: 'architecture.nodes.certbot.sub',
    descKey: 'architecture.nodes.certbot.desc',
    stack: ['Certbot', 'Let’s Encrypt', 'Auto-renew every 12h', 'Webroot challenge'],
  },
  frontend: {
    icon: 'fab fa-vuejs',
    titleKey: 'architecture.nodes.frontend.title',
    subKey: 'architecture.nodes.frontend.sub',
    descKey: 'architecture.nodes.frontend.desc',
    stack: ['Vue 3', 'Vite', 'Pinia', 'Vue Router', 'vue-i18n', 'Three.js', 'D3', 'Cytoscape'],
  },
  backend: {
    icon: 'fab fa-laravel',
    titleKey: 'architecture.nodes.backend.title',
    subKey: 'architecture.nodes.backend.sub',
    descKey: 'architecture.nodes.backend.desc',
    stack: ['Laravel 10', 'PHP 8.3', 'JWT auth', 'Eloquent', 'REST API', 'Admin CRUD'],
  },
  ai: {
    icon: 'fas fa-robot',
    titleKey: 'architecture.nodes.ai.title',
    subKey: 'architecture.nodes.ai.sub',
    descKey: 'architecture.nodes.ai.desc',
    stack: ['Go 1.21', 'Multi-provider failover', 'Redis cache', 'Rate limiting', 'Graceful shutdown'],
  },
  worker: {
    icon: 'fas fa-gears',
    titleKey: 'architecture.nodes.worker.title',
    subKey: 'architecture.nodes.worker.sub',
    descKey: 'architecture.nodes.worker.desc',
    stack: ['Laravel queues', 'Redis queue', 'ProcessImageJob', 'ProcessAudioJob', 'ProcessVideoJob'],
  },
  perf: {
    icon: 'fas fa-gauge-high',
    titleKey: 'architecture.nodes.perf.title',
    subKey: 'architecture.nodes.perf.sub',
    descKey: 'architecture.nodes.perf.desc',
    stack: ['Node.js', 'Python', 'C++', 'PHP', 'C# / .NET', 'Go', 'Java'],
  },
  mysql: {
    icon: 'fas fa-database',
    titleKey: 'architecture.nodes.mysql.title',
    subKey: 'architecture.nodes.mysql.sub',
    descKey: 'architecture.nodes.mysql.desc',
    stack: ['MySQL 8.0.35', '2 schemas', 'Strict SQL mode', 'Healthcheck', 'Docker secret'],
  },
  redis: {
    icon: 'fas fa-bolt',
    titleKey: 'architecture.nodes.redis.title',
    subKey: 'architecture.nodes.redis.sub',
    descKey: 'architecture.nodes.redis.desc',
    stack: ['Redis 7.2', 'Cache', 'Session', 'Queue', 'AI response cache'],
  },
  minio: {
    icon: 'fas fa-cloud',
    titleKey: 'architecture.nodes.minio.title',
    subKey: 'architecture.nodes.minio.sub',
    descKey: 'architecture.nodes.minio.desc',
    stack: ['MinIO', 'S3 compatible', 'Portfolio media', 'Long-cache file API', 'Docker secrets'],
  },
  providers: {
    icon: 'fas fa-wand-magic-sparkles',
    titleKey: 'architecture.nodes.providers.title',
    subKey: 'architecture.nodes.providers.sub',
    descKey: 'architecture.nodes.providers.desc',
    stack: ['Google Gemini', 'OpenAI', 'Groq', 'Health failover', 'Docker secrets'],
  },
}

const positionPopover = () => {
  if (isMobile.value || !anchorRect || !popoverEl.value) return
  const rect = anchorRect
  const el = popoverEl.value
  const margin = 12
  const width = el.offsetWidth
  const height = el.offsetHeight
  let left = rect.left + rect.width / 2 - width / 2
  left = Math.min(Math.max(left, margin), window.innerWidth - width - margin)
  let top = rect.bottom + 14
  let placement = 'bottom'
  if (top + height > window.innerHeight - margin) {
    top = Math.max(margin, rect.top - height - 14)
    placement = 'top'
  }
  const anchorCenter = rect.left + rect.width / 2
  const arrowLeft = Math.min(Math.max(anchorCenter - left, 18), width - 18)
  popoverPos.left = left
  popoverPos.top = top
  popoverPos.placement = placement
  popoverPos.arrowLeft = arrowLeft
}

const openNode = (node, event) => {
  if (activeKey.value === node.key) {
    closeNode()
    return
  }
  activeKey.value = node.key
  if (!isMobile.value) {
    anchorRect = event.currentTarget.getBoundingClientRect()
    nextTick(positionPopover)
  } else if (typeof window !== 'undefined' && window.__lenis) {
    // Lock page scroll while the mobile bottom sheet is open
    window.__lenis.stop()
  }
}

const closeNode = () => {
  activeKey.value = null
  anchorRect = null
  if (typeof window !== 'undefined' && window.__lenis) window.__lenis.start()
}

const onDocumentClick = event => {
  if (!activeKey.value) return
  if (isMobile.value) return
  const target = event.target
  if (target.closest && (target.closest('.node-popover') || target.closest('.flow-node'))) return
  closeNode()
}

const onKeydown = event => {
  if (event.key === 'Escape' && activeKey.value) closeNode()
}

const onResize = () => {
  isMobile.value = window.innerWidth < 768
  if (activeKey.value) {
    if (isMobile.value) {
      anchorRect = null
    } else {
      anchorRect = null
    }
    // keep open and let node anchor recompute next click; close to avoid stale anchor
    closeNode()
  }
}

const onScroll = () => {
  if (activeKey.value && !isMobile.value) closeNode()
}

onMounted(() => {
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true, capture: true })
  document.addEventListener('click', onDocumentClick)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onScroll, { capture: true })
  document.removeEventListener('click', onDocumentClick)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style lang="scss" scoped>
.architecture-section {
  position: relative;
  padding: 4rem 0;
  background: linear-gradient(
    135deg,
    rgba(73, 194, 223, 0.12) 0%,
    rgba(102, 126, 234, 0.1) 40%,
    rgba(46, 199, 116, 0.1) 100%
  );
}

.architecture-section p,
.architecture-section .lead {
  font-family: var(--t-body, 'Quicksand', sans-serif);
  color: var(--t-ink-2, #4a4a6a);
}

.arch-facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.7rem;
  margin-bottom: 1.2rem;
}

.arch-fact {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.7rem 0.9rem;
  border-radius: calc(var(--t-card-radius, 18px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 10px 26px rgba(45, 46, 95, 0.08));
}

.arch-fact strong {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.45rem;
  color: var(--t-accent, #6b46c1);
  line-height: 1.05;
}

.arch-fact span {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--t-muted, #6c757d);
}

.arch-panel {
  padding: 1.2rem 1.3rem 1.4rem;
  border-radius: var(--t-card-radius, 18px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 14px 36px rgba(45, 46, 95, 0.1));
  color: var(--t-ink, #2d2e5f);
  backdrop-filter: var(--craft-blur, none);
}

.flow-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 0.7rem;
}

.flow-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--t-muted, #6c757d);
}

.flow-hint i {
  color: var(--t-accent, #6b46c1);
}

.flow-legend {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.9rem;
  font-size: 0.7rem;
  color: var(--t-muted, #6c757d);
}

.flow-legend__item {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.flow-legend__line {
  width: 26px;
  height: 0;
  border-top: 2px solid var(--t-accent, #6b46c1);
}

.flow-legend__line--flow {
  border-top-style: solid;
}

.flow-legend__line--support {
  border-top-style: dashed;
  opacity: 0.65;
}

.flow-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 0.35rem;
  -webkit-overflow-scrolling: touch;
}

.flow-canvas {
  position: relative;
  width: 100%;
  min-width: 900px;
  aspect-ratio: 1120 / 570;
}

.flow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  z-index: 0;
}

.flow-edge {
  fill: none;
  stroke: var(--t-accent, #6b46c1);
  stroke-width: 1.6;
  stroke-linejoin: round;
  stroke-linecap: butt;
  opacity: 0.9;
}

.flow-edge.is-dashed {
  stroke-dasharray: 4 5;
  opacity: 0.55;
  stroke-width: 1.4;
}

.flow-edge-pulse {
  fill: none;
  stroke: var(--t-accent, #6b46c1);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-dasharray: 10 240;
  opacity: 0.35;
  animation: flowPulse 3.4s linear infinite;
}

@keyframes flowPulse {
  to {
    stroke-dashoffset: -250;
  }
}

.flow-edge-label {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 1;
  padding: 0.12rem 0.4rem;
  border-radius: 5px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.96));
  color: var(--t-muted, #6c757d);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.58rem;
  font-weight: 600;
  line-height: 1.35;
  white-space: nowrap;
  pointer-events: none;
}

.flow-node {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.55rem;
  text-align: left;
  border-radius: calc(var(--t-card-radius, 16px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-surface-2, rgba(255, 255, 255, 0.94));
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(45, 46, 95, 0.06);
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    background 0.22s ease;
}

.flow-node:hover {
  transform: translateY(-2px);
  border-color: var(--t-accent, #6b46c1);
  box-shadow: 0 8px 18px rgba(45, 46, 95, 0.14);
  z-index: 3;
}

.flow-node:active {
  transform: scale(0.98);
}

.flow-node.is-active {
  border-color: var(--t-accent, #6b46c1);
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.1));
  box-shadow: 0 0 0 1.5px var(--t-accent, #6b46c1);
  z-index: 3;
}

.flow-node:focus-visible {
  outline: 2px solid var(--t-accent, #6b46c1);
  outline-offset: 2px;
  z-index: 4;
}

.flow-node__icon {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.08));
  color: var(--t-accent, #6b46c1);
  font-size: 0.74rem;
  transition:
    background 0.22s ease,
    color 0.22s ease;
}

.flow-node.is-active .flow-node__icon,
.flow-node:hover .flow-node__icon {
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
}

.flow-node__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.15;
}

.flow-node__text strong {
  font-size: 0.76rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.flow-node__text small {
  font-size: 0.62rem;
  color: var(--t-muted, #6c757d);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Shared popover/sheet content */
.node-popover,
.node-sheet {
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.node-popover {
  position: fixed;
  z-index: 2500;
  width: min(340px, calc(100vw - 24px));
  padding: 1rem 1.05rem;
  border-radius: calc(var(--t-card-radius, 18px) - 4px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-surface, #ffffff);
  box-shadow: 0 22px 54px rgba(15, 10, 35, 0.35);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.node-popover__arrow {
  position: absolute;
  width: 12px;
  height: 12px;
  transform: translateX(-50%) rotate(45deg);
  background: var(--t-surface, #ffffff);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
}

.node-popover.is-bottom .node-popover__arrow {
  top: -7px;
  border-right: none;
  border-bottom: none;
}

.node-popover.is-top .node-popover__arrow {
  bottom: -7px;
  border-left: none;
  border-top: none;
}

.node-popover__close {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.05));
  color: var(--t-ink, #2d2e5f);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.node-popover__close:hover {
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
}

.node-popover__close:active {
  transform: scale(0.94);
}

.node-popover__head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.55rem;
  padding-right: 1.6rem;
}

.node-popover__icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
  font-size: 0.98rem;
}

.node-popover__head h5 {
  margin: 0;
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  font-size: 0.98rem;
  color: var(--t-ink, #2d2e5f);
}

.node-popover__sub {
  font-size: 0.74rem;
  color: var(--t-muted, #6c757d);
}

.node-popover p,
.node-sheet p {
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
  margin-bottom: 0.7rem;
}

.node-popover__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.node-popover-enter-active,
.node-popover-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.node-popover-enter-from,
.node-popover-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.97);
}

/* Mobile bottom sheet */
.node-sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2500;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(18, 12, 38, 0.5);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.node-sheet {
  position: relative;
  width: min(560px, 100%);
  max-height: 72vh;
  overflow-y: auto;
  padding: 1.4rem 1.2rem 1.5rem;
  border-radius: 22px 22px 0 0;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  border-bottom: none;
  background: var(--t-surface, #ffffff);
  box-shadow: 0 -18px 44px rgba(15, 10, 35, 0.32);
}

.node-sheet__handle {
  width: 44px;
  height: 4px;
  border-radius: 999px;
  background: var(--t-border, rgba(45, 46, 95, 0.25));
  margin: 0 auto 0.9rem;
}

.node-sheet-enter-active,
.node-sheet-leave-active {
  transition: opacity 0.24s ease;
}

.node-sheet-enter-active .node-sheet,
.node-sheet-leave-active .node-sheet {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.node-sheet-enter-from,
.node-sheet-leave-to {
  opacity: 0;
}

.node-sheet-enter-from .node-sheet,
.node-sheet-leave-to .node-sheet {
  transform: translateY(100%);
}

.arch-footnote {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.2rem;
  padding: 0.9rem 1.1rem;
  border-radius: calc(var(--t-card-radius, 18px) - 6px);
  border: 1px dashed var(--t-border, rgba(45, 46, 95, 0.24));
  background: var(--t-surface, rgba(255, 255, 255, 0.6));
}

.arch-footnote p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--t-ink-2, #4a4a6a);
  flex: 1;
  min-width: 240px;
}

.arch-footnote p i {
  color: var(--t-accent, #6b46c1);
  margin-right: 0.35rem;
}

.arch-repo-btn {
  margin: 0;
  padding: 0.75rem 1.4rem !important;
  font-size: 0.86rem !important;
}

@media (max-width: 991px) {
  .arch-facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 576px) {
  .arch-panel {
    padding: 1rem;
  }

  .flow-toolbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .arch-footnote {
    flex-direction: column;
    align-items: flex-start;
  }
}

html[data-motion='reduced'] .flow-edge-pulse {
  animation: none;
  opacity: 0;
}

html[data-motion='reduced'] .flow-node,
html[data-motion='reduced'] .node-popover-enter-active,
html[data-motion='reduced'] .node-popover-leave-active,
html[data-motion='reduced'] .node-sheet-enter-active,
html[data-motion='reduced'] .node-sheet-leave-active,
html[data-motion='reduced'] .node-sheet-enter-active .node-sheet,
html[data-motion='reduced'] .node-sheet-leave-active .node-sheet {
  transition-duration: 0.18s;
}
</style>
