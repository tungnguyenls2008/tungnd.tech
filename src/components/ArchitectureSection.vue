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
                  <path
                    v-for="(edge, index) in edges"
                    :key="index"
                    :d="edge.d"
                    class="flow-edge"
                    :class="{ 'is-dashed': edge.dashed, 'is-flow': edge.flow }"
                    marker-end="url(#arch-arrow)"
                  />
                </svg>

                <button
                  v-for="node in layout"
                  :key="node.key"
                  type="button"
                  class="flow-node"
                  :class="{ 'is-active': selected === node.key }"
                  :style="nodeStyle(node)"
                  :aria-pressed="selected === node.key"
                  @click="selected = node.key"
                >
                  <span class="flow-node__icon">
                    <i :class="nodes[node.key].icon" aria-hidden="true"></i>
                  </span>
                  <span class="flow-node__text">
                    <strong>{{ $t(nodes[node.key].titleKey) }}</strong>
                    <small>{{ $t(nodes[node.key].subKey) }}</small>
                  </span>
                </button>
              </div>
            </div>

            <Transition name="arch-detail" mode="out-in">
              <div
                :key="selected"
                class="arch-detail"
                role="region"
                :aria-label="$t('architecture.detailLabel')"
              >
                <div class="arch-detail__head">
                  <span class="arch-detail__icon">
                    <i :class="nodes[selected].icon" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h5>{{ $t(nodes[selected].titleKey) }}</h5>
                    <span class="arch-detail__sub">{{ $t(nodes[selected].subKey) }}</span>
                  </div>
                </div>
                <p>{{ $t(nodes[selected].descKey) }}</p>
                <div class="arch-detail__stack">
                  <span v-for="tag in nodes[selected].stack" :key="tag" class="tag">{{ tag }}</span>
                </div>
              </div>
            </Transition>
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
  </section>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('backend')

const facts = [
  { value: '17', labelKey: 'architecture.factContainers' },
  { value: '5', labelKey: 'architecture.factNetworks' },
  { value: '7', labelKey: 'architecture.factRuntimes' },
  { value: '3', labelKey: 'architecture.factAiProviders' },
]

const VIEW_W = 1120
const VIEW_H = 570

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

const edges = [
  // Client -> Nginx
  { d: 'M560 78 C560 102 470 98 430 122', flow: true },
  // Certbot -> Nginx (support)
  { d: 'M640 151 H544', dashed: true },
  // Nginx -> app services
  { d: 'M430 180 C430 214 140 204 140 240', flow: true },
  { d: 'M430 180 C430 208 410 214 410 240', flow: true },
  { d: 'M430 180 C430 214 680 204 680 240', flow: true },
  { d: 'M430 180 C470 218 960 198 960 240', flow: true },
  // Laravel -> data & queue
  { d: 'M330 304 C220 345 140 370 140 460', flow: true },
  { d: 'M410 304 V350', flow: true },
  { d: 'M490 304 C620 365 680 370 680 460', flow: true },
  // Queue -> Redis
  { d: 'M410 408 V460', flow: true },
  // AI -> Redis & AI providers
  { d: 'M620 304 C520 360 460 390 410 460', flow: true },
  { d: 'M750 304 C860 350 960 370 960 460', flow: true },
  // Perf lab support link from Nginx already; dashed relation Perf -> backend? keep separate
  { d: 'M840 272 C760 284 560 284 520 272', dashed: true },
]

const nodeStyle = node => ({
  left: `${(node.x / VIEW_W) * 100}%`,
  top: `${(node.y / VIEW_H) * 100}%`,
  width: `${(node.w / VIEW_W) * 100}%`,
  height: `${(node.h / VIEW_H) * 100}%`,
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
  border-top-style: dashed;
}

.flow-legend__line--support {
  border-top-style: dotted;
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
}

.flow-edge {
  fill: none;
  stroke: var(--t-accent, #6b46c1);
  stroke-width: 1.8;
  stroke-linecap: round;
  opacity: 0.85;
}

.flow-edge.is-dashed {
  stroke-dasharray: 4 6;
  opacity: 0.55;
  stroke-width: 1.5;
}

.flow-edge.is-flow {
  stroke-dasharray: 9 7;
  animation: flowDash 1.3s linear infinite;
}

@keyframes flowDash {
  to {
    stroke-dashoffset: -32;
  }
}

.flow-node {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.55rem;
  text-align: left;
  border-radius: calc(var(--t-card-radius, 16px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-surface-2, rgba(255, 255, 255, 0.9));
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
  z-index: 2;
}

.flow-node:active {
  transform: scale(0.98);
}

.flow-node.is-active {
  border-color: var(--t-accent, #6b46c1);
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.1));
  box-shadow: 0 0 0 1.5px var(--t-accent, #6b46c1);
  z-index: 2;
}

.flow-node:focus-visible {
  outline: 2px solid var(--t-accent, #6b46c1);
  outline-offset: 2px;
  z-index: 3;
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

.arch-detail {
  margin-top: 1rem;
  padding: 1.05rem 1.1rem;
  border-radius: calc(var(--t-card-radius, 18px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
}

.arch-detail__head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.55rem;
}

.arch-detail__icon {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
  font-size: 1.05rem;
}

.arch-detail h5 {
  margin: 0;
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  font-size: 1.02rem;
  color: var(--t-ink, #2d2e5f);
}

.arch-detail__sub {
  font-size: 0.76rem;
  color: var(--t-muted, #6c757d);
}

.arch-detail p {
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 0.75rem;
  color: var(--t-ink-2, #4a4a6a);
}

.arch-detail__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.arch-detail-enter-active,
.arch-detail-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.arch-detail-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.arch-detail-leave-to {
  opacity: 0;
  transform: translateY(-4px);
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

html[data-motion='reduced'] .flow-edge.is-flow {
  animation: none;
}

html[data-motion='reduced'] .flow-node,
html[data-motion='reduced'] .arch-detail-enter-active,
html[data-motion='reduced'] .arch-detail-leave-active {
  transition-duration: 0.16s;
}
</style>
