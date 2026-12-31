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
            <div class="arch-board">
              <!-- Edge column -->
              <div class="arch-column">
                <div class="arch-col-label">{{ $t('architecture.colEdge') }}</div>
                <button
                  v-for="key in columns.edge"
                  :key="key"
                  type="button"
                  class="arch-node"
                  :class="{ 'is-active': selected === key }"
                  :aria-pressed="selected === key"
                  @click="selected = key"
                >
                  <span class="arch-node__icon">
                    <i :class="nodes[key].icon" aria-hidden="true"></i>
                  </span>
                  <span class="arch-node__text">
                    <strong>{{ $t(nodes[key].titleKey) }}</strong>
                    <small>{{ $t(nodes[key].subKey) }}</small>
                  </span>
                </button>
              </div>

              <div class="arch-flow" aria-hidden="true">
                <span class="arch-flow__line"></span>
                <span class="arch-flow__label">{{ $t('architecture.flowRequest') }}</span>
              </div>

              <!-- Services column -->
              <div class="arch-column">
                <div class="arch-col-label">{{ $t('architecture.colServices') }}</div>
                <button
                  v-for="key in columns.services"
                  :key="key"
                  type="button"
                  class="arch-node"
                  :class="{ 'is-active': selected === key }"
                  :aria-pressed="selected === key"
                  @click="selected = key"
                >
                  <span class="arch-node__icon">
                    <i :class="nodes[key].icon" aria-hidden="true"></i>
                  </span>
                  <span class="arch-node__text">
                    <strong>{{ $t(nodes[key].titleKey) }}</strong>
                    <small>{{ $t(nodes[key].subKey) }}</small>
                  </span>
                </button>
              </div>

              <div class="arch-flow" aria-hidden="true">
                <span class="arch-flow__line"></span>
                <span class="arch-flow__label">{{ $t('architecture.flowData') }}</span>
              </div>

              <!-- Data column -->
              <div class="arch-column">
                <div class="arch-col-label">{{ $t('architecture.colData') }}</div>
                <button
                  v-for="key in columns.data"
                  :key="key"
                  type="button"
                  class="arch-node"
                  :class="{ 'is-active': selected === key }"
                  :aria-pressed="selected === key"
                  @click="selected = key"
                >
                  <span class="arch-node__icon">
                    <i :class="nodes[key].icon" aria-hidden="true"></i>
                  </span>
                  <span class="arch-node__text">
                    <strong>{{ $t(nodes[key].titleKey) }}</strong>
                    <small>{{ $t(nodes[key].subKey) }}</small>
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

const columns = {
  edge: ['nginx'],
  services: ['frontend', 'backend', 'ai', 'worker', 'perf'],
  data: ['mysql', 'redis', 'minio', 'providers'],
}

const nodes = {
  nginx: {
    icon: 'fas fa-shield-halved',
    titleKey: 'architecture.nodes.nginx.title',
    subKey: 'architecture.nodes.nginx.sub',
    descKey: 'architecture.nodes.nginx.desc',
    stack: ['Nginx 1.25', 'Certbot / Let’s Encrypt', 'Reverse proxy', 'Gzip + security headers'],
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
  padding: 1.4rem;
  border-radius: var(--t-card-radius, 18px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 14px 36px rgba(45, 46, 95, 0.1));
  color: var(--t-ink, #2d2e5f);
  backdrop-filter: var(--craft-blur, none);
}

.arch-board {
  display: grid;
  grid-template-columns: 1fr 42px 1.25fr 42px 1fr;
  gap: 0.6rem;
  align-items: stretch;
}

.arch-column {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
}

.arch-col-label {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--t-muted, #6c757d);
  padding: 0 0.15rem 0.1rem;
}

.arch-node {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
  padding: 0.65rem 0.7rem;
  text-align: left;
  border-radius: calc(var(--t-card-radius, 16px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.14));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  cursor: pointer;
  transition:
    transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.24s ease,
    box-shadow 0.24s ease,
    background 0.24s ease;
}

.arch-node:hover {
  transform: translateY(-2px);
  border-color: var(--t-accent, #6b46c1);
  box-shadow: 0 8px 20px rgba(45, 46, 95, 0.12);
}

.arch-node:active {
  transform: scale(0.985);
}

.arch-node.is-active {
  border-color: var(--t-accent, #6b46c1);
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.1));
  box-shadow: 0 0 0 1px var(--t-accent, #6b46c1);
}

.arch-node:focus-visible {
  outline: 2px solid var(--t-accent, #6b46c1);
  outline-offset: 2px;
}

.arch-node__icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.08));
  color: var(--t-accent, #6b46c1);
  font-size: 0.95rem;
  transition:
    background 0.24s ease,
    color 0.24s ease,
    transform 0.24s ease;
}

.arch-node.is-active .arch-node__icon,
.arch-node:hover .arch-node__icon {
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #ffffff);
  transform: scale(1.04);
}

.arch-node__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.2;
}

.arch-node__text strong {
  font-size: 0.88rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.arch-node__text small {
  font-size: 0.7rem;
  color: var(--t-muted, #6c757d);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.arch-flow {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  position: relative;
}

.arch-flow__line {
  width: 2px;
  flex: 1;
  max-height: 160px;
  background: repeating-linear-gradient(
    to bottom,
    var(--t-accent, #6b46c1) 0 8px,
    transparent 8px 16px
  );
  background-size: 2px 32px;
  animation: archFlow 1.1s linear infinite;
  opacity: 0.8;
}

@keyframes archFlow {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 0 32px;
  }
}

.arch-flow__label {
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--t-muted, #6c757d);
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  white-space: nowrap;
}

.arch-detail {
  margin-top: 1.1rem;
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
  .arch-board {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  .arch-flow {
    flex-direction: row;
    gap: 0.6rem;
    padding: 0.1rem 0;
  }

  .arch-flow__line {
    width: 100%;
    height: 2px;
    max-height: none;
    flex: 1;
    background: repeating-linear-gradient(
      to right,
      var(--t-accent, #6b46c1) 0 8px,
      transparent 8px 16px
    );
    background-size: 32px 2px;
    animation-name: archFlowHorizontal;
  }

  .arch-flow__label {
    writing-mode: horizontal-tb;
    transform: none;
  }

  .arch-facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@keyframes archFlowHorizontal {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 32px 0;
  }
}

@media (max-width: 576px) {
  .arch-panel {
    padding: 1rem;
  }

  .arch-node {
    padding: 0.6rem;
  }

  .arch-footnote {
    flex-direction: column;
    align-items: flex-start;
  }
}

html[data-motion='reduced'] .arch-flow__line {
  animation: none;
}

html[data-motion='reduced'] .arch-node,
html[data-motion='reduced'] .arch-detail-enter-active,
html[data-motion='reduced'] .arch-detail-leave-active {
  transition-duration: 0.18s;
}
</style>
