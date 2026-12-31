<template>
  <section id="skills" class="text-section text-section--orange">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="text-section__heading section-size--small">{{ $t('nav.skills') }}</h2>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-8 offset-lg-2">
          <h3 class="text-section__title text-center">{{ $t('skills.title') }}</h3>
        </div>
      </div>

      <div class="row justify-content-center mb-4">
        <div class="col-lg-8 col-md-10">
          <div class="proficiency-card">
            <div class="proficiency-title">{{ $t('skills.proficiencyTitle') }}</div>
            <div
              v-for="(item, index) in proficiency"
              :key="item.key"
              class="proficiency-row"
            >
              <span class="proficiency-label">{{ $t(item.key) }}</span>
              <div class="proficiency-track">
                <div
                  class="proficiency-fill"
                  :style="{
                    width: item.level + '%',
                    background: item.color,
                    animationDelay: index * 0.12 + 's',
                  }"
                ></div>
              </div>
              <span class="proficiency-value">{{ item.level }}%</span>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4 justify-content-center">
        <div class="col-lg-3 col-md-6">
          <div class="card h-100 border-0 shadow-sm skill-card">
            <div class="card-body">
              <div class="skill-icon-wrapper mb-3">
                <i class="fas fa-code skill-category-icon"></i>
              </div>
              <h5 class="card-title text-center mb-4">{{ $t('skills.languages') }}</h5>
              <div class="d-flex flex-wrap gap-3 justify-content-center">
                <span class="badge skill-badge bg-primary text-white">
                  <i class="fab fa-php badge-icon"></i>
                  PHP
                </span>
                <span class="badge skill-badge bg-primary text-white">
                  <i class="fab fa-python badge-icon python-icon"></i>
                  Python
                </span>
                <span class="badge skill-badge bg-primary text-white">
                  <i class="fab fa-js-square badge-icon"></i>
                  JavaScript
                </span>
                <span class="badge skill-badge bg-primary text-white">
                  <i class="fab fa-js-square badge-icon typescript-icon"></i>
                  TypeScript
                </span>
                <span class="badge skill-badge bg-primary text-white">
                  <i class="fab fa-html5 badge-icon"></i>
                  HTML5
                </span>
                <span class="badge skill-badge bg-primary text-white">
                  <i class="fab fa-css3-alt badge-icon"></i>
                  CSS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6">
          <div class="card h-100 border-0 shadow-sm skill-card">
            <div class="card-body">
              <div class="skill-icon-wrapper mb-3">
                <i class="fas fa-layer-group skill-category-icon"></i>
              </div>
              <h5 class="card-title text-center mb-4">{{ $t('skills.frameworks') }}</h5>
              <div class="d-flex flex-wrap gap-3 justify-content-center">
                <span class="badge skill-badge bg-success text-white">
                  <i class="fab fa-laravel badge-icon"></i>
                  Laravel
                </span>
                <span class="badge skill-badge bg-success text-white">
                  <i class="fab fa-vuejs badge-icon"></i>
                  Vue.js
                </span>
                <span class="badge skill-badge bg-success text-white">
                  <i class="fab fa-symfony badge-icon"></i>
                  Symfony
                </span>
                <span class="badge skill-badge bg-success text-white">
                  <i class="fas fa-code-branch badge-icon"></i>
                  Yii2
                </span>
                <span class="badge skill-badge bg-success text-white">
                  <i class="fas fa-birthday-cake badge-icon"></i>
                  CakePHP
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6">
          <div class="card h-100 border-0 shadow-sm skill-card">
            <div class="card-body">
              <div class="skill-icon-wrapper mb-3">
                <i class="fas fa-database skill-category-icon"></i>
              </div>
              <h5 class="card-title text-center mb-4">{{ $t('skills.databases') }}</h5>
              <div class="d-flex flex-wrap gap-3 justify-content-center">
                <span class="badge skill-badge bg-info text-white">
                  <i class="fas fa-database badge-icon mysql-icon"></i>
                  MySQL
                </span>
                <span class="badge skill-badge bg-info text-white">
                  <i class="fas fa-leaf badge-icon mongodb-icon"></i>
                  MongoDB
                </span>
                <span class="badge skill-badge bg-info text-white">
                  <i class="fas fa-fire badge-icon redis-icon"></i>
                  Redis
                </span>
                <span class="badge skill-badge bg-info text-white">
                  <i class="fas fa-feather badge-icon sqlite-icon"></i>
                  SQLite
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6">
          <div class="card h-100 border-0 shadow-sm skill-card">
            <div class="card-body">
              <div class="skill-icon-wrapper mb-3">
                <i class="fas fa-tools skill-category-icon"></i>
              </div>
              <h5 class="card-title text-center mb-4">{{ $t('skills.toolsCloud') }}</h5>
              <div class="d-flex flex-wrap gap-3 justify-content-center">
                <span class="badge skill-badge bg-warning text-white">
                  <i class="fab fa-aws badge-icon"></i>
                  AWS
                </span>
                <span class="badge skill-badge bg-warning text-white">
                  <i class="fab fa-docker badge-icon"></i>
                  Docker
                </span>
                <span class="badge skill-badge bg-warning text-white">
                  <i class="fab fa-linux badge-icon"></i>
                  Linux
                </span>
                <span class="badge skill-badge bg-warning text-white">
                  <i class="fas fa-satellite-dish badge-icon"></i>
                  Postman
                </span>
                <span class="badge skill-badge bg-warning text-white">
                  <i class="fab fa-git-alt badge-icon"></i>
                  Git
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-3 col-md-6">
          <div class="card h-100 border-0 shadow-sm skill-card">
            <div class="card-body">
              <div class="skill-icon-wrapper mb-3">
                <i class="fas fa-robot skill-category-icon"></i>
              </div>
              <h5 class="card-title text-center mb-4">{{ $t('skills.aiTools') }}</h5>
              <div class="d-flex flex-wrap gap-3 justify-content-center">
                <span class="badge skill-badge bg-ai text-white">
                  <i class="fas fa-code-branch badge-icon"></i>
                  GitHub Copilot
                </span>
                <span class="badge skill-badge bg-ai text-white">
                  <i class="fas fa-i-cursor badge-icon"></i>
                  Cursor
                </span>
                <span class="badge skill-badge bg-ai text-white">
                  <i class="fas fa-terminal badge-icon"></i>
                  Claude Code
                </span>
                <span class="badge skill-badge bg-ai text-white">
                  <i class="fas fa-wand-magic-sparkles badge-icon"></i>
                  {{ $t('skills.promptEngineering') }}
                </span>
                <span class="badge skill-badge bg-ai text-white">
                  <i class="fas fa-brain badge-icon"></i>
                  {{ $t('skills.aiToolBuilding') }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Note: This component uses Font Awesome icons
// Make sure Font Awesome is included in your project:
// npm install @fortawesome/fontawesome-free
// And import it in your main.js or globally
const proficiency = [
  { key: 'skills.backendArchitecture', level: 95, color: 'linear-gradient(90deg, #6b46c1, #49c2df)' },
  { key: 'skills.frontendUx', level: 86, color: 'linear-gradient(90deg, #49c2df, #2ec774)' },
  { key: 'skills.cloudDevops', level: 82, color: 'linear-gradient(90deg, #2ec774, #f8ac3a)' },
  { key: 'skills.aiEngineering', level: 92, color: 'linear-gradient(90deg, #f36f8f, #6b46c1)' },
]
</script>

<style lang="scss" scoped>
.text-section {
  overflow: visible;
  padding-top: 2rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 2;
  }

  .text-section__heading {
    z-index: 999 !important;
    overflow: visible;

    &::before {
      content: '';
      position: absolute;
      top: -100px;
      left: -100px;
      right: -100px;
      bottom: -50px;
      z-index: -1;
      pointer-events: none;
    }
  }

  @media (max-width: 768px) {
    padding-top: 1rem;
  }

  .card:not(.skill-card) {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    position: relative;
    z-index: 2;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1) !important;
    }
  }

  p,
  .lead {
    position: relative;
    z-index: 2;
    font-family: 'Quicksand', sans-serif;
  }

  .text-section__heading {
    @media (max-width: 768px) {
      padding-top: 1rem;
      overflow: visible;
    }
  }
}

/* Orange gradient background for Skills section */
.text-section--orange {
  background: linear-gradient(
    135deg,
    rgba(239, 201, 64, 0.1) 0%,
    rgba(255, 152, 0, 0.1) 25%,
    rgba(255, 87, 34, 0.1) 50%,
    rgba(239, 201, 64, 0.1) 75%,
    rgba(255, 152, 0, 0.1) 100%
  );
  padding: 4rem 0;
}

.section-size--small {
  font-size: clamp(50px, 8vw, 150px) !important;
  margin-top: clamp(-25px, -2vw, -40px) !important;
  position: relative;
  z-index: 999 !important;
  overflow: visible !important;

  &::before {
    content: '';
    position: absolute;
    top: -100px;
    left: -100px;
    right: -100px;
    bottom: -50px;
    z-index: -1;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    font-size: clamp(40px, 10vw, 100px) !important;
    margin-top: clamp(-10px, -1vw, -20px) !important;
    line-height: 1.1 !important;
  }

  @media (max-width: 576px) {
    font-size: clamp(35px, 12vw, 80px) !important;
    margin-top: 0 !important;
    line-height: 1.2 !important;
  }

  @media (min-width: 576px) {
    font-size: clamp(80px, 10vw, 170px) !important;
  }

  @media (min-width: 768px) {
    font-size: clamp(120px, 12vw, 200px) !important;
  }

  @media (min-width: 992px) {
    font-size: clamp(150px, 14vw, 220px) !important;
  }

  @media (min-width: 1200px) {
    font-size: clamp(180px, 16vw, 250px) !important;
  }
}

/* Enhanced skill cards */
.skill-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px !important;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s;
  }

  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;

    &::before {
      transform: translateX(100%);
    }

    .skill-category-icon {
      transform: scale(1.1) rotate(5deg);
      color: #ff6b35;
    }

    .skill-badge {
      transform: scale(1.05);
    }
  }
}

/* Category icons */
.skill-icon-wrapper {
  text-align: center;
  padding: 1rem 0;

  .skill-category-icon {
    font-size: 2.5rem;
    color: #6c757d;
    transition: all 0.3s ease;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
}

/* Enhanced badges with icons */
.skill-badge {
  font-size: 0.9rem;
  padding: 0.6rem 1rem;
  margin: 0.3rem;
  border-radius: 25px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  .badge-icon {
    font-size: 1.1rem;
    transition: all 0.3s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);

    .badge-icon {
      transform: scale(1.1);
    }
  }

  &.bg-primary {
    background: linear-gradient(45deg, #007bff, #0056b3) !important;

    &:hover {
      background: linear-gradient(45deg, #0056b3, #004085) !important;
    }
  }

  &.bg-success {
    background: linear-gradient(45deg, #28a745, #1e7e34) !important;

    &:hover {
      background: linear-gradient(45deg, #1e7e34, #155724) !important;
    }
  }

  &.bg-info {
    background: linear-gradient(45deg, #17a2b8, #117a8b) !important;

    &:hover {
      background: linear-gradient(45deg, #117a8b, #0c5460) !important;
    }
  }

  &.bg-warning {
    background: linear-gradient(45deg, #ffc107, #e0a800) !important;

    &:hover {
      background: linear-gradient(45deg, #e0a800, #d39e00) !important;
    }
  }

  &.bg-ai {
    background: linear-gradient(45deg, #667eea, #764ba2) !important;

    &:hover {
      background: linear-gradient(45deg, #5a67d8, #6b3fa0) !important;
    }
  }
}

/* Custom icon colors */
.typescript-icon {
  color: #3178c6;
}

.python-icon {
  color: #ffd43b;
}

.mysql-icon {
  color: #00758f;
}

.mongodb-icon {
  color: #47a248;
}

.redis-icon {
  color: #dc382d;
}

.sqlite-icon {
  color: #003b57;
}

.d-flex.gap-3 {
  gap: 0.6rem !important;

  .skill-badge {
    margin: 0.3rem 0.4rem;
  }
}

@media (max-width: 768px) {
  .d-flex.gap-3 {
    gap: 0.5rem !important;
  }

  .skill-badge {
    font-size: 0.8rem;
    padding: 0.5rem 0.8rem;
    margin: 0.2rem;

    .badge-icon {
      font-size: 1rem;
    }
  }

  .skill-icon-wrapper .skill-category-icon {
    font-size: 2rem;
  }
}

@media (max-width: 576px) {
  .skill-badge {
    font-size: 0.75rem;
    padding: 0.4rem 0.6rem;

    .badge-icon {
      font-size: 0.9rem;
    }
  }

  .skill-icon-wrapper .skill-category-icon {
    font-size: 1.8rem;
  }
}

.proficiency-card {
  background: rgba(255, 255, 255, 0.92);
  border-radius: 20px;
  padding: 1.5rem 1.75rem;
  box-shadow: 0 10px 30px rgba(45, 46, 95, 0.08);
}

.proficiency-title {
  font-weight: 700;
  color: #2d2e5f;
  margin-bottom: 1rem;
  text-align: center;
}

.proficiency-row {
  display: grid;
  grid-template-columns: 230px 1fr 52px;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
  font-size: 0.92rem;
  color: #2d2e5f;
}

.proficiency-label {
  font-weight: 600;
}

.proficiency-track {
  height: 12px;
  border-radius: 999px;
  background: #eef1f8;
  overflow: hidden;
}

.proficiency-fill {
  height: 100%;
  border-radius: 999px;
  animation: barGrow 1.1s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.proficiency-value {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: #5a5d8a;
}

@keyframes barGrow {
  from {
    width: 0;
  }
}

@media (max-width: 576px) {
  .proficiency-card {
    padding: 1.1rem 1rem;
  }

  .proficiency-row {
    grid-template-columns: 1fr 44px;
    row-gap: 0.3rem;
    font-size: 0.82rem;
  }

  .proficiency-track {
    grid-column: 1 / -1;
    order: 3;
  }
}

@media (prefers-reduced-motion: reduce) {
  .proficiency-fill {
    animation: none;
  }
}
</style>
