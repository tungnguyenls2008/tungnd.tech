<template>
  <section class="handwritten-hero portfolio-hero">
    <div class="container-fluid">
      <div class="row align-items-center min-vh-100">
        <div class="col-lg-8 mx-auto text-center mt-5">
          <div class="handwritten-content">
            <h1 class="handwritten-heading portfolio-title mt-5">
              Hi, I'm <span class="text-golden">Tung Nguyen</span>
            </h1>
            <span class="hero-pre-title">{{ $t('hero.preTitle') }}</span>

            <p class="handwritten-subtitle">
              {{ $t('hero.subtitle') }}
            </p>
          </div>

          <div class="d-flex justify-content-center gap-4 mb-5 flex-wrap mt-4">
            <a href="/pdf/NGUYEN-DUC-TUNG.pdf" target="_blank" class="button button--primary">
              <i class="fas fa-file-alt me-2" aria-hidden="true"></i>
              {{ $t('hero.cvButton') }}
            </a>
            <a href="#contact" class="button button--secondary">
              <i class="fas fa-envelope me-2" aria-hidden="true"></i>
              {{ $t('hero.contactButton') }}
            </a>
            <a href="#contact" class="button button--secondary" @click.prevent="bookCall">
              <i class="fas fa-calendar-check me-2" aria-hidden="true"></i>
              {{ $t('growth.bookCall') }}
            </a>
          </div>

          <!-- Hero Stats with Template Counters -->
          <div class="row text-center">
            <div class="col-md-4">
              <AnimatedCounter
                :target-value="7"
                suffix="+"
                :label="$t('hero.yearsExperience')"
                icon="fas fa-briefcase"
                :delay="500"
              />
            </div>
            <div class="col-md-4">
              <AnimatedCounter
                :target-value="20"
                suffix="+"
                :label="$t('hero.projectsCompleted')"
                icon="fas fa-rocket"
                :delay="700"
              />
            </div>
            <div class="col-md-4">
              <AnimatedCounter
                :target-value="99.9"
                suffix="%"
                :label="$t('hero.systemUptime')"
                icon="fas fa-bolt"
                :delay="900"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AnimatedCounter from '@/components/AnimatedCounter.vue'
import { goToContact } from '@/composables/useContactNav'

const bookCall = () => goToContact('call')
</script>

<style lang="scss" scoped>
@import '@/assets/styles/handwritten-hero.scss';

/* Hero section with handwritten styling */
.portfolio-hero {
  background: linear-gradient(
    135deg,
    rgba(102, 126, 234, 0.4) 0%,
    rgba(118, 75, 162, 0.3) 25%,
    rgba(73, 194, 223, 0.3) 50%,
    rgba(46, 199, 116, 0.2) 75%,
    rgba(239, 201, 64, 0.3) 100%
  );
  overflow: visible;
  position: relative;

  /* Readability scrim: keeps the white handwritten copy high-contrast over the pastel gradient */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse at center,
      rgba(35, 38, 90, 0.5) 0%,
      rgba(35, 38, 90, 0.28) 55%,
      rgba(35, 38, 90, 0.1) 100%
    );
    z-index: 0;
    pointer-events: none;
  }

  .container-fluid {
    position: relative;
    z-index: 2;
  }

  .hero-pre-title {
    position: relative;
    z-index: 2;
    color: #fff;
    font-family: 'Quicksand', sans-serif;
    font-size: clamp(1rem, 2vw, 1.3rem);
    font-weight: 600;
    margin-top: 1rem;
    margin-bottom: 1rem;
    padding: 0.4rem 1.1rem;
    display: inline-block;
    border-radius: 999px;
    background: rgba(35, 38, 90, 0.55);
    backdrop-filter: blur(4px);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  }

  .portfolio-title {
    color: white !important;
    font-size: clamp(50px, 12vw, 250px) !important;
    text-shadow:
      0 2px 8px rgba(0, 0, 0, 0.55),
      0 0 3px rgba(0, 0, 0, 0.45);
    position: relative;
    z-index: 999;
    overflow: visible;
    line-height: 1.02 !important;
    padding-bottom: 0.18em;
    margin-bottom: 0 !important;

    .text-golden {
      color: #efc940 !important;
      text-shadow:
        0 2px 8px rgba(0, 0, 0, 0.65),
        0 0 3px rgba(0, 0, 0, 0.5);
    }
  }

  .handwritten-subtitle {
    color: #fff;
    font-size: clamp(18px, 3vw, 32px) !important;
    text-shadow:
      0 2px 8px rgba(0, 0, 0, 0.55),
      0 0 3px rgba(0, 0, 0, 0.45);
    max-width: 900px;
    margin: 2rem auto;
    position: relative;
    z-index: 998;
  }

  .handwritten-content {
    position: relative;
    z-index: 2;
    overflow: visible;
  }
}

/* Mobile responsive styles */
@media (max-width: 768px) {
  .portfolio-hero {
    min-height: auto;
    padding: 2rem 1rem 3rem;
    overflow: hidden;

    .hero-pre-title {
      font-size: 1rem;
      margin-bottom: 0.5rem;
    }

    .portfolio-title {
      font-size: clamp(40px, 12vw, 120px) !important;
      line-height: 1.1 !important;
      margin-bottom: 1rem;
      margin-top: 0 !important;
      padding-top: 1rem;
    }

    .handwritten-subtitle {
      font-size: clamp(16px, 4vw, 24px) !important;
      line-height: 1.4;
      margin-bottom: 2rem;
    }

    .handwritten-content {
      padding-top: 1rem;
    }
  }

  .button {
    font-size: 0.9rem;
    padding: 0.75rem 1.5rem;
    margin: 0.25rem;
    width: 100%;
    max-width: 280px;
    justify-content: center;
    box-sizing: border-box;
    word-wrap: break-word;
  }

  .d-flex.gap-4 {
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 100%;
  }

  .row.text-center .col-md-4 {
    margin-bottom: 1rem;
  }
}

@media (max-width: 576px) {
  .portfolio-hero {
    padding: 1.5rem 0.5rem 2rem;

    .portfolio-title {
      font-size: clamp(35px, 10vw, 80px) !important;
      line-height: 1.2 !important;
      margin-top: 0 !important;
      padding-top: 0.5rem;
    }

    .handwritten-subtitle {
      font-size: clamp(14px, 4vw, 20px) !important;
      margin-bottom: 1.5rem;
    }

    .handwritten-content {
      padding-top: 0.5rem;
    }

    .col-lg-8 {
      padding: 0 1rem;
    }
  }

  .button {
    max-width: 250px;
    font-size: 0.85rem;
    padding: 0.7rem 1.2rem;
    box-sizing: border-box;
  }
}

.button {
  transition: all 0.3s ease;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  margin: 0.5rem;

  &:hover {
    text-decoration: none;
  }
}
</style>
