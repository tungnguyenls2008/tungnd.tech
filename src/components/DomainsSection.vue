<template>
  <section id="domains" class="text-section text-section--teal">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="text-section__heading section-size--small">{{ $t('nav.domains') }}</h2>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-8 offset-lg-2">
          <h3 class="text-section__title text-center">{{ $t('domains.title') }}</h3>
          <p class="lead text-center mb-5">{{ $t('domains.description') }}</p>
        </div>
      </div>

      <div class="row g-4 justify-content-center">
        <div v-for="domain in domains" :key="domain.key" class="col-lg-4 col-md-6">
          <div class="card h-100 border-0 shadow-sm domain-card">
            <div class="card-body text-center">
              <div class="domain-icon-wrapper mb-3">
                <i :class="domain.icon" class="domain-icon"></i>
              </div>
              <h5 class="card-title mb-3">{{ $t(`domains.items.${domain.key}.title`) }}</h5>
              <p class="card-text">{{ $t(`domains.items.${domain.key}.description`) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const domains = [
  { key: 'fintech', icon: 'fas fa-coins' },
  { key: 'ecommerce', icon: 'fas fa-cart-shopping' },
  { key: 'enterprise', icon: 'fas fa-boxes-stacked' },
  { key: 'social', icon: 'fas fa-users' },
  { key: 'aiTooling', icon: 'fas fa-robot' },
  { key: 'realEstate', icon: 'fas fa-building' },
]
</script>

<style lang="scss" scoped>
.text-section {
  overflow: visible;
  padding-top: 2rem;
  position: relative;

  > * {
    position: relative;
    z-index: 2;
  }

  .text-section__heading {
    z-index: 999 !important;
    overflow: visible;
  }

  @media (max-width: 768px) {
    padding-top: 1rem;
  }

  p,
  .lead {
    position: relative;
    z-index: 2;
    font-family: 'Quicksand', sans-serif;
  }
}

.text-section--teal {
  background: linear-gradient(
    135deg,
    rgba(64, 201, 188, 0.1) 0%,
    rgba(0, 150, 136, 0.1) 25%,
    rgba(38, 166, 154, 0.1) 50%,
    rgba(64, 201, 188, 0.1) 75%,
    rgba(0, 150, 136, 0.1) 100%
  );
  padding: 4rem 0;
}

.section-size--small {
  font-size: clamp(50px, 8vw, 150px) !important;
  margin-top: clamp(-25px, -2vw, -40px) !important;
  position: relative;
  z-index: 999 !important;
  overflow: visible !important;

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

.domain-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px !important;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid rgba(255, 255, 255, 0.2);

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;

    .domain-icon {
      transform: scale(1.1) rotate(-5deg);
      color: #009688;
    }
  }

  .card-title {
    font-weight: 700;
    color: #2d2e5f;
  }

  .card-text {
    color: #6c757d;
    font-family: 'Quicksand', sans-serif;
  }
}

.domain-icon-wrapper {
  padding: 1rem 0;

  .domain-icon {
    font-size: 2.8rem;
    color: #6c757d;
    transition: all 0.3s ease;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
}

@media (max-width: 768px) {
  .domain-icon-wrapper .domain-icon {
    font-size: 2.2rem;
  }
}
</style>
