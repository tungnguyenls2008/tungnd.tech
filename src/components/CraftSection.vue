<template>
  <section id="craft" ref="rootEl" class="text-section craft-section">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="text-section__heading section-size--small">{{ $t('nav.craft') }}</h2>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-8 offset-lg-2">
          <h3 class="text-section__title text-center">{{ $t('craft.title') }}</h3>
          <p class="lead text-center mb-5">{{ $t('craft.description') }}</p>
        </div>
      </div>

      <!-- 1. Impact dashboard: KPI chips, gauges and SVG bar chart -->
      <div class="row g-4 mb-5 craft-reveal">
        <div class="col-lg-5">
          <div class="craft-panel h-100">
            <div class="panel-head">
              <span class="status-pill">
                <span class="status-dot" aria-hidden="true"></span>
                {{ $t('craft.available') }}
              </span>
            </div>
            <h5 class="panel-title">{{ $t('craft.dashboardTitle') }}</h5>
            <div class="kpi-grid">
              <div v-for="kpi in kpis" :key="kpi.label" class="kpi">
                <span class="kpi-value">{{ kpi.value }}</span>
                <span class="kpi-label">{{ $t(kpi.label) }}</span>
              </div>
            </div>
            <div class="gauges">
              <div v-for="g in gauges" :key="g.label" class="gauge">
                <svg viewBox="0 0 80 80" aria-hidden="true">
                  <circle class="gauge-bg" cx="40" cy="40" r="32" />
                  <circle
                    class="gauge-fg"
                    cx="40"
                    cy="40"
                    r="32"
                    :stroke-dasharray="gaugeDash(g.value)"
                    :style="{
                      '--gauge-circ': GAUGE_CIRCUMFERENCE,
                      '--gauge-target': gaugeOffset(g.value),
                    }"
                  />
                </svg>
                <div class="gauge-text">
                  <strong>{{ g.value }}%</strong>
                  <small>{{ $t(g.label) }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-7">
          <div class="craft-panel h-100">
            <div class="panel-head panel-head--between">
              <h5 class="panel-title mb-0">{{ $t('craft.impactTitle') }}</h5>
              <span class="panel-hint">{{ $t('craft.hoverHint') }}</span>
            </div>
            <svg
              class="impact-chart"
              viewBox="0 0 600 250"
              role="img"
              :aria-label="$t('craft.impactTitle')"
            >
              <g class="chart-grid">
                <g v-for="v in gridValues" :key="v">
                  <line x1="56" :y1="190 - v * 2" x2="576" :y2="190 - v * 2" />
                  <text x="46" :y="194 - v * 2" text-anchor="end">{{ v }}%</text>
                </g>
              </g>
              <g
                v-for="bar in impactBars"
                :key="bar.key"
                class="bar-group"
                :class="{ 'is-hovered': hoveredBar === bar.key }"
                @mouseenter="hoveredBar = bar.key"
                @mouseleave="hoveredBar = null"
              >
                <title>{{ $t(bar.key) }}: {{ bar.delta }}</title>
                <rect
                  class="chart-bar"
                  :x="bar.x"
                  :y="bar.y"
                  width="64"
                  :height="bar.h"
                  rx="8"
                  :style="{ '--bar-delay': bar.delay }"
                />
                <text class="bar-value" :x="bar.x + 32" :y="bar.y - 10" text-anchor="middle">
                  {{ bar.delta }}
                </text>
                <text class="bar-label" :x="bar.x + 32" y="216" text-anchor="middle">
                  {{ shortLabel(bar.key) }}
                </text>
              </g>
            </svg>
            <div v-if="hoveredBar" class="chart-tooltip" role="status">
              <strong>{{ $t(hoveredBar) }}</strong>
              <span>{{ impactBars.find(b => b.key === hoveredBar)?.delta }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Capabilities table: search, filter, sort, pagination -->
      <div class="row mb-5 craft-reveal">
        <div class="col-12">
          <div class="craft-panel">
            <div class="panel-head panel-head--between flex-wrap gap-2">
              <div>
                <h5 class="panel-title mb-1">{{ $t('craft.capabilitiesTitle') }}</h5>
                <span class="panel-hint">{{ $t('craft.capabilitiesHint') }}</span>
              </div>
              <label class="search-box">
                <i class="fas fa-search" aria-hidden="true"></i>
                <input
                  v-model="searchQuery"
                  type="search"
                  :placeholder="$t('craft.searchPlaceholder')"
                  :aria-label="$t('craft.searchPlaceholder')"
                />
              </label>
            </div>

            <div class="filter-chips" role="group" :aria-label="$t('craft.colCategory')">
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                class="filter-chip"
                :class="{ 'is-active': categoryFilter === cat }"
                :aria-pressed="categoryFilter === cat"
                @click="categoryFilter = cat"
              >
                {{ categoryLabel(cat) }}
              </button>
            </div>

            <div class="table-scroll">
              <table class="cap-table">
                <thead>
                  <tr>
                    <th
                      v-for="col in columns"
                      :key="col.key"
                      scope="col"
                      :aria-sort="
                        sortKey === col.key
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : 'none'
                      "
                    >
                      <button type="button" class="th-sort" @click="sortBy(col.key)">
                        {{ $t(col.label) }}
                        <i :class="sortIcon(col.key)" aria-hidden="true"></i>
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(row, rowIndex) in pagedRows"
                    :key="row.key"
                    class="craft-reveal table-row"
                    :style="{ '--reveal-delay': rowIndex * 45 + 'ms' }"
                  >
                    <td data-label="Skill"><strong>{{ row.label }}</strong></td>
                    <td data-label="Category">
                      <span class="tag">{{ categoryLabel(row.category) }}</span>
                    </td>
                    <td data-label="Proficiency">
                      <div class="level-cell">
                        <div class="level-bar">
                          <span :style="{ width: row.level + '%' }"></span>
                        </div>
                        <span class="level-num">{{ row.level }}%</span>
                      </div>
                    </td>
                    <td data-label="Years">{{ row.years }} yrs</td>
                    <td data-label="Where it shipped">{{ $t('craft.' + row.evidence) }}</td>
                  </tr>
                  <tr v-if="!pagedRows.length">
                    <td colspan="5" class="empty-state">{{ $t('craft.emptyState') }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="table-footer">
              <span class="result-count">
                {{ $t('craft.resultCount', { count: filteredRows.length, total: skillRows.length }) }}
              </span>
              <div class="pager">
                <button
                  type="button"
                  class="pager-btn"
                  :disabled="page <= 1"
                  :aria-label="$t('craft.prev')"
                  @click="page--"
                >
                  <i class="fas fa-chevron-left" aria-hidden="true"></i>
                </button>
                <span class="pager-info">{{ page }} / {{ totalPages }}</span>
                <button
                  type="button"
                  class="pager-btn"
                  :disabled="page >= totalPages"
                  :aria-label="$t('craft.next')"
                  @click="page++"
                >
                  <i class="fas fa-chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Accessible tabs -->
      <div class="row mb-5 craft-reveal">
        <div class="col-lg-10 mx-auto">
          <div class="craft-panel">
            <h5 class="panel-title">{{ $t('craft.tabsTitle') }}</h5>
            <div class="tabs" role="tablist" :aria-label="$t('craft.tabsTitle')">
              <button
                v-for="tab in tabs"
                :id="`craft-tab-btn-${tab.id}`"
                :key="tab.id"
                type="button"
                role="tab"
                class="tab-btn"
                :class="{ 'is-active': activeTab === tab.id }"
                :aria-selected="activeTab === tab.id"
                :aria-controls="`craft-tab-${tab.id}`"
                :tabindex="activeTab === tab.id ? 0 : -1"
                @click="activeTab = tab.id"
                @keydown="onTabKeydown($event, tab.id)"
              >
                {{ $t(tab.label) }}
              </button>
            </div>
            <div
              v-for="tab in tabs"
              v-show="activeTab === tab.id"
              :id="`craft-tab-${tab.id}`"
              :key="tab.id"
              role="tabpanel"
              class="tab-panel"
              :aria-labelledby="`craft-tab-btn-${tab.id}`"
            >
              <p class="tab-lead">{{ $t(tab.body) }}</p>
              <ul class="tab-points">
                <li v-for="point in tab.points" :key="point">
                  <i class="fas fa-check" aria-hidden="true"></i>
                  <span>{{ $t(point) }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- 4. Lazy-loaded case studies + accordion -->
      <div class="row g-4">
        <div class="col-lg-7">
          <div class="panel-head panel-head--between craft-reveal study-head">
            <div>
              <h5 class="panel-title mb-1">{{ $t('craft.caseStudiesTitle') }}</h5>
              <span class="panel-hint">{{ $t('craft.caseStudiesHint') }}</span>
            </div>
            <div class="lazy-controls">
              <span class="lazy-chip" :class="{ 'is-complete': loadedCount === studies.length }">
                <span class="lazy-dot" aria-hidden="true"></span>
                {{ loadedCount }}/{{ studies.length }} {{ $t('craft.lazyLoadedLabel') }}
              </span>
              <button type="button" class="lazy-replay-btn" @click="replayLazyLoad">
                <i class="fas fa-rotate-right" aria-hidden="true"></i>
                {{ $t('craft.replayLazy') }}
              </button>
            </div>
          </div>
          <div class="row g-3">
            <div
              v-for="(study, index) in studies"
              :key="study.key"
              class="col-md-4 craft-reveal"
              :style="{ '--reveal-delay': index * 120 + 'ms' }"
            >
              <article
                class="study-card"
                role="button"
                tabindex="0"
                :aria-label="$t(study.titleKey)"
                @click="openStudy(study)"
                @keydown.enter.prevent="openStudy(study)"
                @keydown.space.prevent="openStudy(study)"
              >
                <div class="study-media" :class="{ 'is-loaded': loadedMedia[study.key] }">
                  <img
                    :key="study.key + '-' + mediaVersion"
                    :src="study.image + '?v=' + mediaVersion"
                    :alt="$t(study.titleKey)"
                    class="craft-lazy"
                    :data-key="study.key"
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="750"
                    @load="markMediaLoaded(study.key)"
                  />
                  <span
                    v-if="!loadedMedia[study.key]"
                    class="media-skeleton"
                    aria-hidden="true"
                  ></span>
                </div>
                <div class="study-body">
                  <span class="tag">{{ $t(study.tagKey) }}</span>
                  <h6>{{ $t(study.titleKey) }}</h6>
                  <span class="study-link">{{ $t('craft.openStudy') }} →</span>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="panel-head craft-reveal">
            <h5 class="panel-title mb-0">{{ $t('craft.faqTitle') }}</h5>
          </div>
          <div class="accordion">
            <div
              v-for="(item, index) in faqs"
              :key="item.key"
              class="accordion-item craft-reveal"
              :style="{ '--reveal-delay': index * 110 + 'ms' }"
            >
              <button
                :id="`craft-faq-btn-${item.key}`"
                type="button"
                class="accordion-trigger"
                :aria-expanded="openFaq === item.key"
                :aria-controls="`craft-faq-${item.key}`"
                @click="toggleFaq(item.key)"
              >
                <span>{{ $t(item.qKey) }}</span>
                <i class="fas" :class="openFaq === item.key ? 'fa-minus' : 'fa-plus'" aria-hidden="true"></i>
              </button>
              <div
                :id="`craft-faq-${item.key}`"
                class="accordion-collapse"
                :class="{ 'is-open': openFaq === item.key }"
                role="region"
                :aria-labelledby="`craft-faq-btn-${item.key}`"
              >
                <div class="accordion-body">
                  {{ $t(item.aKey) }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 5. Copy email with toast -->
      <div class="row mt-5 craft-reveal">
        <div class="col-12 text-center">
          <button type="button" class="button button--primary craft-copy-btn" @click="copyEmail">
            <i class="fas fa-copy me-2" aria-hidden="true"></i>
            {{ $t('craft.copyEmail') }}
          </button>
          <p class="copy-hint">{{ $t('craft.copyHint') }}</p>
        </div>
      </div>
    </div>

    <div v-if="toast" class="craft-toast" role="status" aria-live="polite">
      <i class="fas fa-check-circle" aria-hidden="true"></i>
      {{ toast }}
    </div>
  </section>

  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="selectedStudy"
        class="study-modal-backdrop"
        data-lenis-prevent
        @click.self="closeStudy"
      >
      <div
        class="study-modal"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        :aria-label="$t(selectedStudy.titleKey)"
      >
        <button
          type="button"
          class="study-modal-close"
          :aria-label="$t('craft.closeStudy')"
          @click="closeStudy"
        >
          <i class="fas fa-times" aria-hidden="true"></i>
        </button>
        <img
          class="study-modal-img"
          :src="selectedStudy.image"
          :alt="$t(selectedStudy.titleKey)"
          width="1200"
          height="750"
        />
        <span class="tag">{{ $t(selectedStudy.tagKey) }}</span>
        <h4>{{ $t(selectedStudy.titleKey) }}</h4>
        <p>{{ $t(selectedStudy.detailKey) }}</p>

        <div v-if="selectedStudy.highlights && selectedStudy.highlights.length" class="modal-highlights">
          <div v-for="item in selectedStudy.highlights" :key="item.labelKey" class="modal-highlight">
            <strong>{{ item.value }}</strong>
            <span>{{ $t(item.labelKey) }}</span>
          </div>
        </div>

        <div v-if="selectedStudy.stack && selectedStudy.stack.length" class="modal-stack">
          <span class="stack-label">{{ $t('craft.stackLabel') }}</span>
          <span v-for="item in selectedStudy.stack" :key="item" class="tag">{{ item }}</span>
        </div>

        <div class="modal-detail-block">
          <div class="modal-detail-head">
            <span class="detail-title">{{ $t('craft.detailTitle') }}</span>
            <span class="detail-status" role="status">
              <span v-if="!detailLoaded" class="mini-spinner" aria-hidden="true"></span>
              <i v-else class="fas fa-check" aria-hidden="true"></i>
              {{ detailLoaded ? $t('craft.detailLoadedLabel') : $t('craft.detailLoading') }}
            </span>
          </div>
          <div class="modal-detail-media" :class="{ 'is-loaded': detailLoaded }">
            <img
              v-if="detailShow"
              :src="selectedStudy.detailImage"
              loading="lazy"
              decoding="async"
              :alt="$t(selectedStudy.titleKey) + ' — ' + $t('craft.detailTitle')"
              @load="markDetailLoaded"
            />
            <div v-if="!detailLoaded" class="detail-placeholder" aria-hidden="true">
              <span class="detail-spinner"></span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const rootEl = ref(null)

/* ---------- Dashboard data ---------- */
const kpis = [
  { value: '7+', label: 'craft.kpiYears' },
  { value: '50k+', label: 'craft.kpiTx' },
  { value: '99.8%', label: 'craft.kpiSuccess' },
  { value: '<200ms', label: 'craft.kpiApi' },
]

const gauges = [
  { value: 99.9, label: 'craft.gaugeUptime' },
  { value: 99.8, label: 'craft.gaugeSuccess' },
  { value: 100, label: 'craft.gaugeSatisfaction' },
]

const GAUGE_CIRCUMFERENCE = 2 * Math.PI * 32
const gaugeDash = value => `${(value / 100) * GAUGE_CIRCUMFERENCE} ${GAUGE_CIRCUMFERENCE}`
const gaugeOffset = value => GAUGE_CIRCUMFERENCE * (1 - value / 100)

const gridValues = [0, 20, 40, 60, 80]
const baseBars = [
  { key: 'craft.impactEngagement', value: 25, delta: '+25%' },
  { key: 'craft.impactManhours', value: 30, delta: '-30%' },
  { key: 'craft.impactTaskTime', value: 70, delta: '-70%' },
  { key: 'craft.impactChargebacks', value: 40, delta: '-40%' },
]
const impactBars = baseBars.map((bar, index) => {
  const h = bar.value * 2
  return {
    ...bar,
    x: 56 + index * 152,
    y: 190 - h,
    h,
    delay: `${index * 0.12}s`,
  }
})
const shortLabels = {
  'craft.impactEngagement': 'Engagement',
  'craft.impactManhours': 'Man-hours',
  'craft.impactTaskTime': 'Task time',
  'craft.impactChargebacks': 'Chargebacks',
}
const shortLabel = key => shortLabels[key] || t(key)
const hoveredBar = ref(null)

/* ---------- Capabilities table ---------- */
const columns = [
  { key: 'skill', label: 'craft.colSkill' },
  { key: 'category', label: 'craft.colCategory' },
  { key: 'level', label: 'craft.colLevel' },
  { key: 'years', label: 'craft.colYears' },
  { key: 'evidence', label: 'craft.colEvidence' },
]

const categories = ['all', 'backend', 'frontend', 'cloud', 'ai']
const categoryLabel = cat => {
  if (cat === 'all') return t('craft.catAll')
  return t(`craft.cat${cat.charAt(0).toUpperCase()}${cat.slice(1)}`)
}

const skillRows = [
  { key: 'php', label: 'PHP', category: 'backend', level: 95, years: 8, evidence: 'evFintech' },
  { key: 'laravel', label: 'Laravel', category: 'backend', level: 93, years: 7, evidence: 'evEnterprise' },
  { key: 'mysql', label: 'MySQL', category: 'backend', level: 90, years: 8, evidence: 'evFintech' },
  { key: 'redis', label: 'Redis', category: 'backend', level: 85, years: 6, evidence: 'evMarketplace' },
  { key: 'vue', label: 'Vue.js', category: 'frontend', level: 88, years: 6, evidence: 'evPortfolio' },
  { key: 'js', label: 'JavaScript / TypeScript', category: 'frontend', level: 90, years: 7, evidence: 'evMarketplace' },
  { key: 'aws', label: 'AWS (S3, CloudFront, Route53)', category: 'cloud', level: 82, years: 4, evidence: 'evPortfolio' },
  { key: 'docker', label: 'Docker & CI/CD', category: 'cloud', level: 85, years: 5, evidence: 'evEnterprise' },
  { key: 'ai', label: 'AI tooling & Prompt engineering', category: 'ai', level: 92, years: 2, evidence: 'evAi' },
  { key: 'automation', label: 'Workflow automation', category: 'ai', level: 86, years: 3, evidence: 'evAi' },
]

const searchQuery = ref('')
const categoryFilter = ref('all')
const sortKey = ref('level')
const sortDir = ref('desc')
const page = ref(1)
const pageSize = 6

const filteredRows = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const rows = skillRows.filter(row => {
    const matchesCategory = categoryFilter.value === 'all' || row.category === categoryFilter.value
    const haystack = `${row.label} ${categoryLabel(row.category)} ${t('craft.' + row.evidence)}`.toLowerCase()
    return matchesCategory && (!query || haystack.includes(query))
  })
  const direction = sortDir.value === 'asc' ? 1 : -1
  const valueOf = row => {
    switch (sortKey.value) {
      case 'skill':
        return row.label.toLowerCase()
      case 'category':
        return categoryLabel(row.category).toLowerCase()
      case 'level':
        return row.level
      case 'years':
        return row.years
      case 'evidence':
        return t('craft.' + row.evidence).toLowerCase()
      default:
        return row.level
    }
  }
  return [...rows].sort((a, b) => {
    const av = valueOf(a)
    const bv = valueOf(b)
    if (av < bv) return -1 * direction
    if (av > bv) return 1 * direction
    return 0
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredRows.value.length / pageSize)))
const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredRows.value.slice(start, start + pageSize)
})

watch([searchQuery, categoryFilter, sortKey, sortDir], () => {
  page.value = 1
})
watch(totalPages, max => {
  if (page.value > max) page.value = max
})

const sortBy = key => {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDir.value = key === 'level' || key === 'years' ? 'desc' : 'asc'
  }
}
const sortIcon = key => {
  if (sortKey.value !== key) return 'fas fa-sort'
  return sortDir.value === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down'
}

/* ---------- Tabs ---------- */
const tabs = [
  {
    id: 'architecture',
    label: 'craft.tabArchTitle',
    body: 'craft.tabArchBody',
    points: ['craft.tabArchP1', 'craft.tabArchP2', 'craft.tabArchP3'],
  },
  {
    id: 'ai',
    label: 'craft.tabAiTitle',
    body: 'craft.tabAiBody',
    points: ['craft.tabAiP1', 'craft.tabAiP2', 'craft.tabAiP3'],
  },
  {
    id: 'delivery',
    label: 'craft.tabDeliveryTitle',
    body: 'craft.tabDeliveryBody',
    points: ['craft.tabDeliveryP1', 'craft.tabDeliveryP2', 'craft.tabDeliveryP3'],
  },
]
const activeTab = ref('architecture')
const onTabKeydown = (event, currentId) => {
  const ids = tabs.map(tab => tab.id)
  let nextIndex = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    nextIndex = (ids.indexOf(currentId) + 1) % ids.length
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    nextIndex = (ids.indexOf(currentId) - 1 + ids.length) % ids.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = ids.length - 1
  }
  if (nextIndex === null) return
  event.preventDefault()
  const nextId = ids[nextIndex]
  activeTab.value = nextId
  nextTick(() => {
    const el = document.getElementById(`craft-tab-btn-${nextId}`)
    if (el) el.focus()
  })
}

/* ---------- Lazy studies + accordion ---------- */
const studies = [
  {
    key: 'payment',
    image: '/images/craft/payment.svg',
    detailImage: '/images/craft/payment-detail.svg',
    tagKey: 'craft.study1Tag',
    titleKey: 'craft.study1Title',
    detailKey: 'craft.study1Detail',
    highlights: [
      { value: '50k+', labelKey: 'craft.kpiTx' },
      { value: '99.8%', labelKey: 'craft.kpiSuccess' },
      { value: '<200ms', labelKey: 'craft.kpiApi' },
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'Redis', 'Multi-bank APIs'],
  },
  {
    key: 'platform',
    image: '/images/craft/platform.svg',
    detailImage: '/images/craft/platform-detail.svg',
    tagKey: 'craft.study2Tag',
    titleKey: 'craft.study2Title',
    detailKey: 'craft.study2Detail',
    highlights: [
      { value: '10+', labelKey: 'craft.metricVendors' },
      { value: '30%', labelKey: 'craft.metricManhours' },
      { value: '70%', labelKey: 'craft.metricTaskTime' },
    ],
    stack: ['Microservices', 'OMS', 'Marketplace', 'Social network', '10+ vendors'],
  },
  {
    key: 'ai',
    image: '/images/craft/ai.svg',
    detailImage: '/images/craft/ai-detail.svg',
    tagKey: 'craft.study3Tag',
    titleKey: 'craft.study3Title',
    detailKey: 'craft.study3Detail',
    highlights: [
      { value: '3+', labelKey: 'craft.metricAiAssistants' },
      { value: 'Daily', labelKey: 'craft.metricWorkflow' },
      { value: 'Custom', labelKey: 'craft.metricPrompt' },
    ],
    stack: ['GitHub Copilot', 'Cursor', 'Claude Code', 'Custom AI tools', 'Prompt engineering'],
  },
]
const mediaVersion = ref(0)
const loadedMedia = reactive({})
const mediaStartedAt = {}
const pendingTimers = new Set()
const MIN_SKELETON_MS = 350
const loadedCount = computed(() => studies.filter(study => loadedMedia[study.key]).length)

const markMediaLoaded = key => {
  if (!mediaStartedAt[key]) mediaStartedAt[key] = Date.now()
  const index = Math.max(0, studies.findIndex(study => study.key === key))
  const minimum = MIN_SKELETON_MS + index * 200
  const remaining = Math.max(0, minimum - (Date.now() - mediaStartedAt[key]))
  if (remaining === 0) {
    loadedMedia[key] = true
    return
  }
  const timer = setTimeout(() => {
    loadedMedia[key] = true
    pendingTimers.delete(timer)
  }, remaining)
  pendingTimers.add(timer)
}

const replayLazyLoad = () => {
  pendingTimers.forEach(timer => clearTimeout(timer))
  pendingTimers.clear()
  Object.keys(loadedMedia).forEach(key => delete loadedMedia[key])
  Object.keys(mediaStartedAt).forEach(key => delete mediaStartedAt[key])
  mediaVersion.value += 1
}

const selectedStudy = ref(null)
const detailShow = ref(false)
const detailLoaded = ref(false)
let detailTimer = null
let detailLoadTimer = null

const openStudy = study => {
  selectedStudy.value = study
  detailShow.value = false
  detailLoaded.value = false
  if (detailTimer) clearTimeout(detailTimer)
  if (detailLoadTimer) clearTimeout(detailLoadTimer)
  // Pause inertial page scrolling while the modal is open so wheel/touch scroll
  // moves the modal's own overflow content instead of the background page.
  if (typeof window !== 'undefined' && window.__lenis) window.__lenis.stop()
  detailTimer = setTimeout(() => {
    detailShow.value = true
  }, 380)
}
const markDetailLoaded = () => {
  if (detailLoadTimer) clearTimeout(detailLoadTimer)
  detailLoadTimer = setTimeout(() => {
    detailLoaded.value = true
  }, 260)
}
const closeStudy = () => {
  selectedStudy.value = null
  detailShow.value = false
  detailLoaded.value = false
  if (detailTimer) clearTimeout(detailTimer)
  if (detailLoadTimer) clearTimeout(detailLoadTimer)
  if (typeof window !== 'undefined' && window.__lenis) window.__lenis.start()
}

const faqs = [
  { key: 'quality', qKey: 'craft.faq1Q', aKey: 'craft.faq1A' },
  { key: 'ai', qKey: 'craft.faq2Q', aKey: 'craft.faq2A' },
  { key: 'themes', qKey: 'craft.faq3Q', aKey: 'craft.faq3A' },
]
const openFaq = ref('quality')
const toggleFaq = key => {
  openFaq.value = openFaq.value === key ? null : key
}

/* ---------- Copy email + toast ---------- */
const toast = ref('')
let toastTimer = null
const copyEmail = async () => {
  const email = 'tungnguyenls2008@gmail.com'
  try {
    await navigator.clipboard.writeText(email)
  } catch {
    const area = document.createElement('textarea')
    area.value = email
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    try {
      document.execCommand('copy')
    } catch {
      // best effort fallback
    }
    document.body.removeChild(area)
  }
  showToast(t('craft.copiedToast'))
}

const showToast = message => {
  toast.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2400)
}

/* ---------- Lifecycle: lazy media fallback + reveal + escape ---------- */
let revealObserver = null

const onGlobalKeydown = event => {
  if (event.key === 'Escape') {
    if (selectedStudy.value) closeStudy()
  }
}

const onOpenStudyEvent = event => {
  const key = event.detail && event.detail.key
  const study = studies.find(item => item.key === key)
  if (study) openStudy(study)
}

const onToastEvent = event => {
  if (event.detail && event.detail.message) showToast(event.detail.message)
}

// New rows/cards created by pagination, filtering or sorting must be observed too,
// otherwise they stay at opacity 0 (the .craft-reveal base style).
const observePendingReveals = () => {
  if (!rootEl.value) return
  const els = rootEl.value.querySelectorAll('.craft-reveal:not(.is-visible)')
  if (revealObserver) {
    els.forEach(el => revealObserver.observe(el))
  } else {
    els.forEach(el => el.classList.add('is-visible'))
  }
}

onMounted(() => {
  // If an image was cached and already complete before the load handler ran, mark it loaded.
  document.querySelectorAll('img.craft-lazy').forEach(img => {
    const key = img.getAttribute('data-key')
    if (!key) return
    mediaStartedAt[key] = Date.now()
    if (img.complete) markMediaLoaded(key)
  })

  if (typeof IntersectionObserver !== 'undefined') {
    revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
  }
  observePendingReveals()

  window.addEventListener('keydown', onGlobalKeydown)
  window.addEventListener('craft:open-study', onOpenStudyEvent)
  window.addEventListener('craft:toast', onToastEvent)
})

// Re-observe dynamic rows whenever the table page / filtered set / active tab changes.
watch(
  () => pagedRows.value.map(row => row.key).join('|'),
  async () => {
    await nextTick()
    observePendingReveals()
  }
)

watch(activeTab, async () => {
  await nextTick()
  observePendingReveals()
})

onBeforeUnmount(() => {
  if (revealObserver) revealObserver.disconnect()
  if (toastTimer) clearTimeout(toastTimer)
  if (detailTimer) clearTimeout(detailTimer)
  if (detailLoadTimer) clearTimeout(detailLoadTimer)
  pendingTimers.forEach(timer => clearTimeout(timer))
  pendingTimers.clear()
  if (typeof window !== 'undefined' && window.__lenis) window.__lenis.start()
  window.removeEventListener('keydown', onGlobalKeydown)
  window.removeEventListener('craft:open-study', onOpenStudyEvent)
  window.removeEventListener('craft:toast', onToastEvent)
})
</script>

<style lang="scss" scoped>
.craft-section {
  position: relative;
  overflow: visible;
  padding: 4rem 0;
  background: linear-gradient(
    135deg,
    rgba(107, 70, 193, 0.1) 0%,
    rgba(73, 194, 223, 0.12) 35%,
    rgba(46, 199, 116, 0.1) 70%,
    rgba(243, 111, 143, 0.1) 100%
  );
}

.craft-section p,
.craft-section .lead {
  font-family: var(--t-body, 'Quicksand', sans-serif);
  color: var(--t-ink-2, #4a4a6a);
}

.craft-panel {
  position: relative;
  height: 100%;
  padding: 1.4rem 1.5rem;
  border-radius: var(--t-card-radius, 18px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 12px 30px rgba(45, 46, 95, 0.1));
  color: var(--t-ink, #2d2e5f);
  backdrop-filter: var(--craft-blur, none);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.9rem;
}

.panel-head--between {
  justify-content: space-between;
}

.panel-title {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  color: var(--t-ink, #2d2e5f);
  margin-bottom: 0.9rem;
  font-size: 1.05rem;
}

.panel-hint {
  font-size: 0.78rem;
  color: var(--t-muted, #6c757d);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--t-accent, #2ec774);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(46, 199, 116, 0.35));
  background: var(--t-badge-bg, rgba(46, 199, 116, 0.08));
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--t-accent, #2ec774);
  animation: statusPulse 1.8s ease-in-out infinite;
}

@keyframes statusPulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(46, 199, 116, 0.5);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 0 5px rgba(46, 199, 116, 0);
    transform: scale(1.15);
  }
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
  margin-bottom: 1.1rem;
}

.kpi {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.65rem 0.8rem;
  border-radius: calc(var(--t-card-radius, 16px) - 4px);
  background: var(--t-surface-2, rgba(107, 70, 193, 0.06));
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.08));
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease,
    background 0.25s ease;
}

.kpi:hover {
  transform: translateY(-3px);
  border-color: var(--t-accent, #6b46c1);
}

.kpi-value {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--t-accent, #6b46c1);
  line-height: 1.1;
}

.kpi-label {
  font-size: 0.74rem;
  color: var(--t-muted, #6c757d);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.gauges {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

.gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.25rem;
}

.gauge svg {
  width: 72px;
  height: 72px;
  transform: rotate(-90deg);
}

.gauge-bg {
  fill: none;
  stroke: var(--t-track, rgba(45, 46, 95, 0.1));
  stroke-width: 7;
}

.gauge-fg {
  fill: none;
  stroke: var(--t-accent, #2ec774);
  stroke-width: 7;
  stroke-linecap: round;
}

.craft-reveal.is-visible .gauge-fg {
  animation: gaugeFill 1.15s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes gaugeFill {
  from {
    stroke-dashoffset: var(--gauge-circ);
  }
  to {
    stroke-dashoffset: var(--gauge-target);
  }
}

.gauge-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.gauge-text strong {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 0.92rem;
  color: var(--t-ink, #2d2e5f);
}

.gauge-text small {
  font-size: 0.66rem;
  color: var(--t-muted, #6c757d);
}

/* Chart */
.impact-chart {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
}

.chart-grid line {
  stroke: var(--t-border, rgba(45, 46, 95, 0.12));
  stroke-width: 1;
  stroke-dasharray: 4 5;
}

.chart-grid text {
  fill: var(--t-muted, #6c757d);
  font-size: 11px;
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.chart-bar {
  fill: var(--t-accent, #6b46c1);
  opacity: 0.82;
  transform-box: fill-box;
  transform-origin: bottom;
  transform: scaleY(0);
  transition:
    transform 0.95s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
  transition-delay: var(--bar-delay, 0s), 0s;
}

.craft-reveal.is-visible .chart-bar {
  transform: scaleY(1);
}

.bar-group.is-hovered .chart-bar {
  opacity: 1;
  fill: var(--t-accent, #6b46c1);
  filter: brightness(1.15);
}

.bar-value {
  fill: var(--t-ink, #2d2e5f);
  font-size: 13px;
  font-weight: 700;
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.bar-label {
  fill: var(--t-muted, #6c757d);
  font-size: 11px;
  font-family: var(--t-body, 'Quicksand', sans-serif);
}

.chart-tooltip {
  position: absolute;
  right: 1.2rem;
  bottom: 1rem;
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #fff);
  font-size: 0.78rem;
  box-shadow: var(--t-shadow, 0 8px 20px rgba(45, 46, 95, 0.18));
}

/* Table */
.search-box {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.2));
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
  color: var(--t-muted, #6c757d);
  margin: 0;
}

.search-box input {
  border: none;
  outline: none;
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-size: 0.86rem;
  width: 190px;
}

.search-box input::placeholder {
  color: var(--t-muted, #6c757d);
  opacity: 0.85;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.9rem;
}

.filter-chip {
  padding: 0.32rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.18));
  background: transparent;
  color: var(--t-ink-2, #4a4a6a);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.filter-chip:hover {
  border-color: var(--t-accent, #6b46c1);
  transform: translateY(-1px);
}

.filter-chip:active,
.tab-btn:active,
.pager-btn:active,
.th-sort:active,
.accordion-trigger:active {
  transform: scale(0.96);
}

.filter-chip.is-active {
  background: var(--t-accent, #6b46c1);
  border-color: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #fff);
}

.table-scroll {
  overflow-x: auto;
  border-radius: calc(var(--t-card-radius, 16px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.1));
}

.cap-table {
  width: 100%;
  border-collapse: collapse;
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-size: 0.88rem;
  color: var(--t-ink, #2d2e5f);
  min-width: 640px;
}

.cap-table th,
.cap-table td {
  padding: 0.65rem 0.85rem;
  text-align: left;
  border-bottom: 1px solid var(--t-border, rgba(45, 46, 95, 0.08));
  vertical-align: middle;
}

.cap-table th {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--t-muted, #6c757d);
  background: var(--t-surface-2, rgba(45, 46, 95, 0.04));
  white-space: nowrap;
}

.cap-table tbody tr:last-child td {
  border-bottom: none;
}

.cap-table tbody tr:hover {
  background: var(--t-hover, rgba(107, 70, 193, 0.05));
}

.th-sort {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  color: inherit;
  text-transform: inherit;
  letter-spacing: inherit;
  cursor: pointer;
}

.th-sort:hover {
  color: var(--t-accent, #6b46c1);
}

.tag {
  display: inline-block;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.1));
  color: var(--t-accent, #6b46c1);
  border: 1px solid var(--t-badge-border, transparent);
  white-space: nowrap;
}

.level-cell {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 130px;
}

.level-bar {
  flex: 1;
  height: 8px;
  border-radius: 999px;
  background: var(--t-track, rgba(45, 46, 95, 0.1));
  overflow: hidden;
}

.level-bar span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--t-bar, linear-gradient(90deg, #6b46c1, #49c2df));
  transition: width 0.5s ease;
}

.level-num {
  font-size: 0.78rem;
  color: var(--t-muted, #6c757d);
  min-width: 34px;
  text-align: right;
}

.empty-state {
  text-align: center;
  padding: 1.6rem !important;
  color: var(--t-muted, #6c757d);
}

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.8rem;
}

.result-count {
  font-size: 0.8rem;
  color: var(--t-muted, #6c757d);
}

.pager {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.pager-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.2));
  background: transparent;
  color: var(--t-ink, #2d2e5f);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
}

.pager-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.pager-info {
  font-size: 0.8rem;
  color: var(--t-muted, #6c757d);
  min-width: 38px;
  text-align: center;
}

/* Tabs */
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  border-bottom: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
}

.tab-btn {
  border: 1px solid transparent;
  background: transparent;
  color: var(--t-ink-2, #4a4a6a);
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-weight: 600;
  font-size: 0.88rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  color: var(--t-accent, #6b46c1);
  border-color: var(--t-border, rgba(45, 46, 95, 0.18));
}

.tab-btn.is-active {
  background: var(--t-accent, #6b46c1);
  color: var(--t-on-accent, #fff);
  border-color: var(--t-accent, #6b46c1);
}

.tab-btn:focus-visible,
.filter-chip:focus-visible,
.th-sort:focus-visible,
.pager-btn:focus-visible,
.accordion-trigger:focus-visible,
.study-card:focus-visible,
.study-modal-close:focus-visible,
.craft-copy-btn:focus-visible {
  outline: 2px solid var(--t-accent, #6b46c1);
  outline-offset: 2px;
}

.tab-panel {
  animation: fadeIn 0.25s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}

.tab-lead {
  font-weight: 600;
  color: var(--t-ink, #2d2e5f) !important;
  margin-bottom: 0.7rem;
}

.tab-points {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.tab-points li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.92rem;
  color: var(--t-ink-2, #4a4a6a);
}

.tab-points i {
  color: var(--t-accent, #2ec774);
  margin-top: 0.22rem;
}

/* Case studies (lazy loaded) */
.study-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border-radius: var(--t-card-radius, 16px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  box-shadow: var(--t-shadow, 0 10px 26px rgba(45, 46, 95, 0.1));
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.study-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 22px 44px rgba(45, 46, 95, 0.18);
}

.study-card:active {
  transform: translateY(-3px) scale(0.985);
}

.study-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--t-surface-2, rgba(45, 46, 95, 0.06));
}

.study-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transform: scale(1.02);
  transition:
    opacity 0.45s ease,
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.study-media.is-loaded img {
  opacity: 1;
  transform: scale(1);
}

.study-card:hover .study-media.is-loaded img {
  transform: scale(1.06);
}

.media-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    transparent 20%,
    rgba(255, 255, 255, 0.35) 40%,
    rgba(255, 255, 255, 0.35) 55%,
    transparent 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}

@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

.study-body {
  padding: 0.85rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  align-items: flex-start;
}

.study-body h6 {
  margin: 0;
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  font-size: 0.94rem;
  color: var(--t-ink, #2d2e5f);
}

.study-link {
  font-size: 0.78rem;
  color: var(--t-accent, #6b46c1);
  font-weight: 600;
}

/* Accordion */
.accordion {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.accordion-item {
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  border-radius: calc(var(--t-card-radius, 16px) - 4px);
  background: var(--t-surface, rgba(255, 255, 255, 0.94));
  overflow: hidden;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border: none;
  background: transparent;
  padding: 0.85rem 1rem;
  text-align: left;
  font-family: var(--t-body, 'Quicksand', sans-serif);
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--t-ink, #2d2e5f);
  cursor: pointer;
}

.accordion-trigger i {
  color: var(--t-accent, #6b46c1);
  font-size: 0.78rem;
}

.accordion-collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.accordion-collapse.is-open {
  grid-template-rows: 1fr;
}

.accordion-body {
  overflow: hidden;
  min-height: 0;
  padding: 0 1rem;
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--t-ink-2, #4a4a6a);
  opacity: 0.2;
  transition:
    padding 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.3s ease;
}

.accordion-collapse.is-open .accordion-body {
  padding-bottom: 0.9rem;
  opacity: 1;
}

/* Copy CTA + toast */
.craft-copy-btn {
  margin: 0;
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;
}

.craft-copy-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(73, 194, 223, 0.35);
}

.craft-copy-btn:active {
  transform: scale(0.97);
}

.copy-hint {
  margin-top: 0.6rem !important;
  font-size: 0.8rem;
  color: var(--t-muted, #6c757d) !important;
}

.craft-toast {
  position: fixed;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  z-index: 2100;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.1rem;
  border-radius: 999px;
  background: var(--t-accent, #2ec774);
  color: var(--t-on-accent, #fff);
  font-size: 0.86rem;
  font-weight: 600;
  box-shadow: 0 14px 34px rgba(20, 10, 40, 0.25);
  animation: toastIn 0.25s ease;
}

@keyframes toastIn {
  from {
    opacity: 0;
    transform: translate(-50%, 10px);
  }
}

/* Modal transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.28s ease;
}

.modal-enter-active .study-modal,
.modal-leave-active .study-modal {
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.28s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .study-modal,
.modal-leave-to .study-modal {
  transform: translateY(20px) scale(0.96);
  opacity: 0;
}

/* Reveal animation (staggered by --reveal-delay) */
.craft-reveal {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0ms);
}

.craft-reveal.is-visible {
  opacity: 1;
  transform: none;
}

.table-row.craft-reveal {
  transform: translateY(10px);
  transition:
    opacity 0.45s ease,
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0ms);
}

.table-row.craft-reveal.is-visible {
  transform: none;
}

/* Modal */
.study-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(20, 12, 40, 0.6);
  backdrop-filter: blur(6px);
}

.study-modal {
  position: relative;
  width: min(640px, 100%);
  max-height: 88vh;
  overflow-y: auto;
  padding: 1.4rem;
  border-radius: var(--t-card-radius, 18px);
  background: var(--t-surface, #ffffff);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  box-shadow: 0 24px 60px rgba(15, 10, 35, 0.4);
  color: var(--t-ink, #2d2e5f);
}

.study-modal-img {
  width: 100%;
  height: auto;
  border-radius: calc(var(--t-card-radius, 18px) - 6px);
  margin-bottom: 1rem;
  display: block;
}

.study-modal h4 {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  margin: 0.7rem 0 0.5rem;
  color: var(--t-ink, #2d2e5f);
}

.study-modal p {
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--t-ink-2, #4a4a6a);
  margin: 0;
}

.study-modal-close {
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface, #fff);
  color: var(--t-ink, #2d2e5f);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

/* Lazy-load controls + indicators */
.study-head {
  gap: 0.75rem;
}

.lazy-controls {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.lazy-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.16));
  background: var(--t-badge-bg, rgba(107, 70, 193, 0.08));
  color: var(--t-ink-2, #4a4a6a);
  font-size: 0.74rem;
  font-weight: 600;
  white-space: nowrap;
  transition:
    border-color 0.25s ease,
    color 0.25s ease;
}

.lazy-chip.is-complete {
  border-color: var(--t-accent, #2ec774);
  color: var(--t-accent, #2ec774);
}

.lazy-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--t-accent, #6b46c1);
  animation: statusPulse 1.8s ease-in-out infinite;
}

.lazy-chip.is-complete .lazy-dot {
  animation: none;
}

.lazy-replay-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.32rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.18));
  background: transparent;
  color: var(--t-ink-2, #4a4a6a);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.22s ease;
}

.lazy-replay-btn:hover {
  border-color: var(--t-accent, #6b46c1);
  color: var(--t-accent, #6b46c1);
}

.lazy-replay-btn:active {
  transform: scale(0.95);
}

.lazy-replay-btn:hover i {
  transform: rotate(180deg);
}

.lazy-replay-btn i {
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Modal richer content + lazy detail visual */
.modal-highlights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  margin: 1rem 0 0.85rem;
}

.modal-highlight {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.6rem 0.7rem;
  border-radius: calc(var(--t-card-radius, 14px) - 6px);
  border: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
  background: var(--t-surface-2, rgba(107, 70, 193, 0.06));
}

.modal-highlight strong {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-size: 1.1rem;
  color: var(--t-accent, #6b46c1);
  line-height: 1.1;
}

.modal-highlight span {
  font-size: 0.68rem;
  color: var(--t-muted, #6c757d);
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.modal-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.stack-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--t-muted, #6c757d);
  margin-right: 0.2rem;
}

.modal-detail-block {
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--t-border, rgba(45, 46, 95, 0.12));
}

.modal-detail-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  margin-bottom: 0.6rem;
}

.detail-title {
  font-family: var(--t-display, 'Quicksand', sans-serif);
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--t-ink, #2d2e5f);
}

.detail-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--t-accent, #6b46c1);
}

.mini-spinner,
.detail-spinner {
  display: inline-block;
  border-radius: 50%;
  border: 2px solid var(--t-border, rgba(45, 46, 95, 0.2));
  border-top-color: var(--t-accent, #6b46c1);
  animation: spin 0.8s linear infinite;
}

.mini-spinner {
  width: 12px;
  height: 12px;
}

.detail-spinner {
  width: 32px;
  height: 32px;
  border-width: 3px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.modal-detail-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: calc(var(--t-card-radius, 18px) - 8px);
  background: var(--t-surface-2, rgba(45, 46, 95, 0.06));
}

.modal-detail-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transform: scale(1.02);
  transition:
    opacity 0.45s ease,
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.modal-detail-media.is-loaded img {
  opacity: 1;
  transform: scale(1);
}

.detail-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--t-surface-2, rgba(45, 46, 95, 0.06));
}

/* Responsive */
@media (max-width: 991px) {
  .gauges {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .cap-table {
    min-width: 560px;
  }

  .panel-head--between {
    align-items: flex-start;
  }

  .search-box input {
    width: 140px;
  }
}

@media (max-width: 576px) {
  .craft-panel {
    padding: 1.1rem 1rem;
  }

  .study-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .lazy-controls {
    width: 100%;
  }

  .modal-highlights {
    grid-template-columns: 1fr;
  }

  .modal-detail-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.3rem;
  }

  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .gauges {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.25rem;
  }

  .gauge svg {
    width: 58px;
    height: 58px;
  }

  .gauge-text small {
    font-size: 0.58rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  html:not([data-motion='full']) {
  /* Short opacity/simple transitions only (no springs, loops or parallax) — never instant on/off */
  .craft-reveal,
  .table-row.craft-reveal {
    transform: none !important;
    transition: opacity 0.24s ease !important;
    transition-delay: var(--reveal-delay, 0ms) !important;
  }

  .chart-bar {
    transition: transform 0.24s ease !important;
    transition-delay: var(--bar-delay, 0s) !important;
  }

  .craft-reveal.is-visible .gauge-fg {
    animation-duration: 0.24s !important;
  }

  .media-skeleton,
  .status-dot,
  .lazy-dot {
    animation: none !important;
  }

  .mini-spinner,
  .detail-spinner {
    animation-duration: 1.6s !important;
  }

  .tab-panel,
  .craft-toast,
  .modal-enter-active,
  .modal-leave-active {
    animation-duration: 0.24s !important;
    transition-duration: 0.24s !important;
  }

  .study-card:hover,
  .study-card:active,
  .kpi:hover,
  .filter-chip:hover,
  .craft-copy-btn:hover,
  .craft-copy-btn:active {
    transform: none !important;
  }

  .study-card:hover .study-media.is-loaded img {
    transform: scale(1) !important;
  }

  .accordion-collapse,
  .accordion-body {
    transition-duration: 0.24s !important;
  }
  }
}

/* Runtime motion toggle: reduced mode (short simple transitions, no loops) */
html[data-motion='reduced'] .craft-reveal,
html[data-motion='reduced'] .table-row.craft-reveal {
  transform: none !important;
  transition: opacity 0.24s ease !important;
  transition-delay: var(--reveal-delay, 0ms) !important;
}

html[data-motion='reduced'] .chart-bar {
  transition: transform 0.24s ease !important;
  transition-delay: var(--bar-delay, 0s) !important;
}

html[data-motion='reduced'] .craft-reveal.is-visible .gauge-fg {
  animation-duration: 0.24s !important;
}

html[data-motion='reduced'] .media-skeleton,
html[data-motion='reduced'] .status-dot,
html[data-motion='reduced'] .lazy-dot {
  animation: none !important;
}

html[data-motion='reduced'] .mini-spinner,
html[data-motion='reduced'] .detail-spinner {
  animation-duration: 1.6s !important;
}

html[data-motion='reduced'] .study-card:hover,
html[data-motion='reduced'] .study-card:active,
html[data-motion='reduced'] .kpi:hover,
html[data-motion='reduced'] .filter-chip:hover,
html[data-motion='reduced'] .craft-copy-btn:hover,
html[data-motion='reduced'] .craft-copy-btn:active {
  transform: none !important;
}

html[data-motion='reduced'] .study-card:hover .study-media.is-loaded img {
  transform: scale(1) !important;
}

html[data-motion='reduced'] .accordion-collapse,
html[data-motion='reduced'] .accordion-body {
  transition-duration: 0.24s !important;
}

html[data-motion='reduced'] .craft-toast {
  animation-duration: 0.24s !important;
}
</style>
