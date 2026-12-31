<template>
  <section id="contact" class="py-5 bg-light">
    <div class="container-fluid">
      <div class="row align-items-center justify-content-center">
        <!-- Left Column - Contact Info -->
        <div class="col-lg-5 col-xl-4 pe-lg-5">
          <div class="contact-content">
            <span class="heading__pre-title">{{ $t('contactSection.preTitle') }}</span>
            <h2 class="heading__title mb-4">{{ $t('contactSection.title') }}</h2>
            <p class="lead mb-4">
              {{ $t('contactSection.description') }}
            </p>

            <!-- Language Badges -->
            <div class="language-badges">
              <h6 class="mb-3">{{ $t('contactSection.languagesTitle') }}</h6>
              <div class="d-flex flex-wrap gap-3">
                <span class="badge bg-primary text-white p-2"
                  >🇻🇳 {{ $t('contactSection.vietnamese') }}</span
                >
                <span class="badge bg-primary text-white p-2"
                  >🇬🇧 {{ $t('contactSection.english') }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Contact Links -->
        <div class="col-lg-7 col-xl-6">
          <div class="card border-0 shadow-lg">
            <div class="card-body p-4 p-lg-5">
              <div class="row g-3">
                <div v-for="link in contactLinks" :key="link.id" class="col-md-6">
                  <a
                    :href="link.href"
                    :target="link.external ? '_blank' : null"
                    :rel="link.external ? 'noopener' : null"
                    class="contact-card"
                  >
                    <span class="contact-card__icon">
                      <i :class="link.icon"></i>
                    </span>
                    <span class="contact-card__body">
                      <strong>{{ $t(link.label) }}</strong>
                      <span class="contact-card__value">{{ link.value }}</span>
                    </span>
                  </a>
                </div>
              </div>

              <a
                href="/pdf/NGUYEN-DUC-TUNG.pdf"
                target="_blank"
                rel="noopener"
                class="button button--primary w-100 mt-4 text-center"
              >
                <i class="fas fa-download me-2"></i>
                <span>{{ $t('hero.cvButton') }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const contactLinks = [
  {
    id: 'email',
    label: 'contactSection.email',
    value: 'tungnguyenls2008@gmail.com',
    href: 'mailto:tungnguyenls2008@gmail.com',
    icon: 'fas fa-envelope',
  },
  {
    id: 'phone',
    label: 'contactSection.phone',
    value: '0914 831 089',
    href: 'tel:+84914831089',
    icon: 'fas fa-phone',
  },
  {
    id: 'website',
    label: 'contactSection.website',
    value: 'tungnd.tech',
    href: 'https://tungnd.tech',
    icon: 'fas fa-globe',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'contactSection.linkedin',
    value: 'in/tungnguyen0a280',
    href: 'https://www.linkedin.com/in/tungnguyen0a280/',
    icon: 'fab fa-linkedin',
    external: true,
  },
  {
    id: 'github',
    label: 'contactSection.github',
    value: 'github.com/tungnguyenls2008',
    href: 'https://github.com/tungnguyenls2008',
    icon: 'fab fa-github',
    external: true,
  },
]
</script>

<style lang="scss" scoped>
.contact-content {
  .heading__pre-title {
    font-size: 1rem;
    color: #6c757d;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 500;
  }

  .heading__title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #343a40;
    line-height: 1.2;

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  text-decoration: none;
  color: #343a40;
  background: #fff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #007bff;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 123, 255, 0.15);
  }

  &__icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
    color: #fff;
    font-size: 1.2rem;
  }

  &__body {
    display: flex;
    flex-direction: column;
    overflow: hidden;

    strong {
      font-weight: 600;
      margin-bottom: 2px;
    }
  }

  &__value {
    font-size: 0.9rem;
    color: #6c757d;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.language-badges {
  h6 {
    color: #343a40;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .badge {
    font-size: 0.85rem;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    font-weight: 500;
    margin: 0.25rem;
  }
}

@media (max-width: 991px) {
  .contact-content {
    margin-bottom: 2rem;
    text-align: center;

    .language-badges .d-flex {
      justify-content: center;
    }
  }
}
</style>
