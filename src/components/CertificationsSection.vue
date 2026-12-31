<template>
  <section id="certified" class="text-section text-section--pink">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="text-section__heading section-size--small">{{ $t('nav.certified') }}</h2>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-8 offset-lg-2">
          <h3 class="text-section__title text-center">{{ $t('certifications.title') }}</h3>
        </div>
      </div>

      <div class="row g-4 justify-content-center">
        <div class="col-lg-4 col-md-6">
          <div class="card border-0 shadow-sm text-center">
            <div class="card-body">
              <i class="fas fa-cloud display-4 mb-3 d-block" aria-hidden="true"></i>
              <h5 class="card-title">{{ $t('certifications.awsCloudArchitect') }}</h5>
              <p class="text-muted">UDACITY, 2023</p>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-md-6">
          <div class="card border-0 shadow-sm text-center">
            <div class="card-body">
              <i class="fab fa-php display-4 mb-3 d-block" aria-hidden="true"></i>
              <h5 class="card-title">{{ $t('certifications.certifiedPhpDeveloper') }}</h5>
              <p class="text-muted">CODEGYM JSC, 2020</p>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-md-6">
          <div class="card border-0 shadow-sm text-center">
            <div class="card-body">
              <i class="fas fa-shield-alt display-4 mb-3 d-block" aria-hidden="true"></i>
              <h5 class="card-title">{{ $t('certifications.securityNetworkProfessional') }}</h5>
              <p class="text-muted">BACHKHOA-APTECH, 2018</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No additional imports needed for this component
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

  .card {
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

/* Pink gradient background for Certifications section */
.text-section--pink {
  background: linear-gradient(
    135deg,
    rgba(233, 30, 99, 0.1) 0%,
    rgba(156, 39, 176, 0.1) 25%,
    rgba(103, 58, 183, 0.1) 50%,
    rgba(233, 30, 99, 0.1) 75%,
    rgba(156, 39, 176, 0.1) 100%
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
</style>
