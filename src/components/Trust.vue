<template>
  <section id="trust" class="section">
    <div class="section__inner">
      <div class="section__eyebrow">
        {{ t('header.navTrust') }}
      </div>
      <h2 class="section__title">
        {{ t('trust.title') }}
      </h2>

      <div class="trust-grid">
        <article
          v-for="(block, index) in blocks"
          :key="index"
          class="card card--glass"
          v-reveal
        >
          <div class="card__media">
            <span>{{ trustIcons[index] }}</span>
          </div>
          <h3 class="card__title">
            {{ block.title }}
          </h3>
          <p class="card__text">
            {{ block.text }}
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

const blocks = computed(() => tm('trust.blocks'));

const trustIcons = ['🤝', '✉️', '📅'];
</script>

