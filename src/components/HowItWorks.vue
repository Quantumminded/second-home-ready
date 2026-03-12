<template>
  <section id="how" class="section section--soft">
    <div class="section__inner">
      <div class="section__eyebrow">
        {{ t('header.navHow') }}
      </div>
      <h2 class="section__title">
        {{ t('howItWorks.title') }}
      </h2>

      <div class="card-grid">
        <article
          v-for="(step, index) in steps"
          :key="index"
          class="card card--glass"
          v-reveal
        >
          <!-- Image-style cover for a more visual, story-like presentation -->
          <div class="card__media">
            <span>{{ icons[index] }}</span>
          </div>
          <h3 class="card__title">
            {{ step.title }}
          </h3>
          <p class="card__text">
            {{ step.text }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t, tm } = useI18n();

// Localized list of steps
const steps = computed(() => tm('howItWorks.steps'));

// Icons act as non-generic visual metaphors for each step
const icons = ['📍', '🧼', '🔑'];
</script>

