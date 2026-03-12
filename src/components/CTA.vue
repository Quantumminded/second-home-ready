<template>
  <section class="section section--soft">
    <div class="section__inner final-cta" v-reveal>
      <h2 class="section__title">
        {{ t('finalCta.title') }}
      </h2>
      <p class="final-cta__text">
        {{ t('finalCta.text') }}
      </p>
      <button
        type="button"
        class="btn btn--primary"
        @click="$emit('open-contact')"
      >
        {{ t('finalCta.button') }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

defineEmits(['open-contact']);

const { t } = useI18n();
</script>

