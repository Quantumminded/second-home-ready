<template>
  <header class="site-header">
    <div class="site-header__inner">
      <div class="site-header__brand">
        <div class="site-header__logo-mark">
          🏡
        </div>
        <div class="site-header__logo-text">
          <span class="site-header__logo-main">
            {{ t('header.logo') }}
          </span>
        </div>
      </div>

      <nav class="site-header__nav">
        <span class="site-header__nav-link" @click="scrollTo('how')">
          {{ t('header.navHow') }}
        </span>
        <span class="site-header__nav-link" @click="scrollTo('included')">
          {{ t('header.navIncluded') }}
        </span>
        <span class="site-header__nav-link" @click="scrollTo('who')">
          {{ t('header.navWho') }}
        </span>
        <span class="site-header__nav-link" @click="scrollTo('trust')">
          {{ t('header.navTrust') }}
        </span>
      </nav>

      <div class="site-header__right">
        <div class="lang-switcher" aria-label="Language selector">
          <button
            v-for="code in languages"
            :key="code"
            type="button"
            class="lang-switcher__btn"
            :class="{ 'lang-switcher__btn--active': currentLocale === code }"
            @click="setLang(code)"
          >
            {{ code.toUpperCase() }}
          </button>
        </div>

        <button
          type="button"
          class="btn btn--primary"
          @click="$emit('open-contact')"
        >
          {{ t('header.cta') }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

defineEmits(['open-contact']);

const { locale, t } = useI18n();

const languages = ['en', 'de', 'it'];

const currentLocale = computed(() => locale.value);

function setLang(code) {
  locale.value = code;
}

function scrollTo(targetId) {
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
</script>

