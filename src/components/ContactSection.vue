<template>
  <section id="contact" class="contact-section py-5">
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
              <div class="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                <span class="badge lang-badge">
                  <img src="/flags/vn.svg" alt="" class="lang-badge__flag" />
                  {{ $t('contactSection.vietnamese') }}
                </span>
                <span class="badge lang-badge">
                  <img src="/flags/gb.svg" alt="" class="lang-badge__flag" />
                  {{ $t('contactSection.english') }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Contact Links -->
        <div class="col-lg-7 col-xl-6">
          <div class="card border-0 shadow-lg">
            <div class="card-body p-4 p-lg-5">
              <div class="row g-3">
                <div
                  v-for="link in contactLinks"
                  :key="link.id"
                  :class="link.wide ? 'col-12' : 'col-md-6'"
                >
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
    wide: true,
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
    value: 'tungnguyenls2008',
    href: 'https://github.com/tungnguyenls2008',
    icon: 'fab fa-github',
    external: true,
  },
]
</script>

<style lang="scss" scoped>
.contact-section {
  background: linear-gradient(
    135deg,
    rgba(102, 126, 234, 0.12) 0%,
    rgba(73, 194, 223, 0.14) 50%,
    rgba(46, 199, 116, 0.12) 100%
  );
}

.contact-content {
  .heading__pre-title {
    font-size: 1rem;
    color: #6b46c1;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 700;
  }

  .heading__title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #2d2e5f;
    line-height: 1.2;

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  height: 100%;
  padding: 0.95rem 1.1rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  text-decoration: none;
  color: #343a40;
  background: #fff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #6b46c1;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(107, 70, 193, 0.18);
  }

  &__icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: linear-gradient(135deg, #6b46c1 0%, #49c2df 100%);
    color: #fff;
    font-size: 1.2rem;
  }

  &__body {
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
      font-weight: 600;
      margin-bottom: 2px;
      color: #2d2e5f;
    }
  }

  &__value {
    font-size: 0.9rem;
    color: #5a5d8a;
    overflow-wrap: anywhere;
  }
}

.language-badges {
  h6 {
    color: #2d2e5f;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .lang-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.85rem;
    padding: 0.5rem 0.85rem;
    border-radius: 999px;
    font-weight: 600;
    background: linear-gradient(135deg, #6b46c1 0%, #49c2df 100%);
    color: #fff;
  }

  .lang-badge__flag {
    width: 18px;
    height: 13px;
    border-radius: 2px;
    object-fit: cover;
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
