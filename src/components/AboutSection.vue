<template>
  <section id="about" class="text-section text-section--blue">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="text-section__heading section-size--small">{{ $t('nav.about') }}</h2>
        </div>
      </div>
      <div class="row">
        <div class="col-lg-8 offset-lg-2">
          <h3 class="text-section__title text-center">{{ $t('about.title') }}</h3>
        </div>
      </div>

      <div class="row align-items-center">
        <div class="col-lg-6">
          <div class="handwritten-content">
            <div class="about-photo-wrap">
              <img
                src="/images/profile.png"
                alt="Nguyen Duc Tung"
                class="about-photo"
                width="132"
                height="132"
                loading="lazy"
              />
            </div>
            <p class="lead">
              {{ $t('about.description1') }}
            </p>
            <p>
              {{ $t('about.description2') }}
            </p>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="row g-3">
            <div class="col-6 mb-2">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="fas fa-bullseye display-4 mb-3" aria-hidden="true"></i>
                  <h6 class="card-title">{{ $t('about.solutionOriented') }}</h6>
                </div>
              </div>
            </div>
            <div class="col-6 mb-2">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="fas fa-handshake display-4 mb-3" aria-hidden="true"></i>
                  <h6 class="card-title">{{ $t('about.collaborative') }}</h6>
                </div>
              </div>
            </div>
            <div class="col-6 mb-2">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="fas fa-rocket display-4 mb-3" aria-hidden="true"></i>
                  <h6 class="card-title">{{ $t('about.innovation') }}</h6>
                </div>
              </div>
            </div>
            <div class="col-6 mb-2">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                  <i class="fas fa-globe display-4 mb-3" aria-hidden="true"></i>
                  <h6 class="card-title">{{ $t('about.crossCultural') }}</h6>
                </div>
              </div>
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

  .handwritten-content {
    position: relative;
    z-index: 2;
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

.about-photo-wrap {
  margin-bottom: 1.25rem;
  display: flex;
}

.about-photo {
  width: 132px;
  height: 132px;
  object-fit: cover;
  object-position: center top;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 12px 30px rgba(45, 46, 95, 0.2);
}

/* Blue gradient background for About section */
.text-section--blue {
  background: linear-gradient(
    135deg,
    rgba(73, 194, 223, 0.1) 0%,
    rgba(46, 199, 116, 0.1) 25%,
    rgba(102, 126, 234, 0.1) 50%,
    rgba(118, 75, 162, 0.1) 75%,
    rgba(73, 194, 223, 0.1) 100%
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
