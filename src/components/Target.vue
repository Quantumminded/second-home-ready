<template>
  <section id="who" class="section section--soft">
    <div class="section__inner">
      <div class="section__eyebrow">
        {{ t('header.navWho') }}
      </div>
      <h2 class="section__title">
        {{ t('target.title') }}
      </h2>

      <div class="card card--glass" v-reveal>
        <div class="card__media">
          <!-- Placeholder for a quiet, lived-in interior shot -->
          <span>🏖️</span>
        </div>
        <div class="text-block">
          <p
            v-for="(para, index) in paragraphs"
            :key="index"
          >
            <template v-if="para.startsWith('- ')">
              <span>•</span>
              <span>{{ para.slice(2) }}</span>
            </template>
            <template v-else>
              {{ para }}
            </template>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t, tm } = useI18n();

// Paragraphs include some bullet-like lines starting with "- "
const paragraphs = computed(() => tm('target.paragraphs'));
</script>

