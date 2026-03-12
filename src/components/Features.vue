<template>
  <section id="included" class="section section--muted">
    <div class="section__inner">
      <div class="section__eyebrow">
        {{ t('header.navIncluded') }}
      </div>
      <h2 class="section__title">
        {{ t('features.title') }}
      </h2>

      <div class="card-grid">
        <article
          v-for="(item, index) in items"
          :key="index"
          class="card card--glass"
          v-reveal
        >
          <div class="card__media">
            <!-- Icon stands in for a curated image; easy to replace with real visuals -->
            <span>{{ featureIcons[index] }}</span>
          </div>
          <h3 class="card__title">
            {{ item.title }}
          </h3>
          <p class="card__text">
            {{ item.text }}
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

const items = computed(() => tm('features.items'));

const featureIcons = ['🧹', '🌬️', '🛏️', '🧭', '📷'];
</script>

