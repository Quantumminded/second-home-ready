<template>
  <!-- Full-width hero with media background (video or image) -->
  <section class="hero" aria-labelledby="hero-title">
    <!-- Background media layer -->
    <div class="hero__media">
      <!--
        Optional silent looping video.
        Replace src with your own file in /public or /src/assets if available.
        The background image from CSS still provides a good fallback.
      -->
      <!--
      <video
        class="hero__video"
        autoplay
        muted
        loop
        playsinline
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
      </video>
      -->
    </div>

    <div class="hero__inner">
      <!-- Glass panel with main content -->
      <div class="hero__panel" v-reveal>
        <span class="badge">
          <span>✨</span>
          <span>{{ t('hero.badge') }}</span>
        </span>

        <h1 id="hero-title" class="hero__title">
          {{ t('hero.title') }}
        </h1>

        <p class="hero__subtitle">
          {{ t('hero.subtitle') }}
        </p>

        <div class="hero__actions">
          <button
            type="button"
            class="btn btn--primary"
            @click="$emit('open-contact')"
          >
            {{ t('hero.primaryCta') }}
          </button>
          <button
            type="button"
            class="btn btn--outline"
            @click="scrollToHow"
          >
            {{ t('hero.secondaryCta') }}
          </button>
        </div>

        <div class="hero__meta">
          <span class="hero__stat">
            <span>🧹</span>
            <span>{{ t('common.tagline') }}</span>
          </span>
          <span class="hero__stat">
            <span>🔒</span>
            <span>Private homes only – no Airbnb management</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

defineEmits(['open-contact']);

const { t } = useI18n();

function scrollToHow() {
  const el = document.getElementById('how');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
</script>


