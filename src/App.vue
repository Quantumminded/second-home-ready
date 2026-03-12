<template>
  <div class="app-root">
    <Header @open-contact="openModal" />

    <main>
      <Hero @open-contact="openModal" />
      <HowItWorks />
      <Features />
      <Target />
      <Trust />
      <CTA @open-contact="openModal" />
    </main>

    <ContactModal
      :visible="isModalOpen"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Header from './components/Header.vue';
import Hero from './components/Hero.vue';
import HowItWorks from './components/HowItWorks.vue';
import Features from './components/Features.vue';
import Target from './components/Target.vue';
import Trust from './components/Trust.vue';
import CTA from './components/CTA.vue';
import ContactModal from './components/ContactModal.vue';

const isModalOpen = ref(false);

function openModal() {
  isModalOpen.value = true;
}

function closeModal() {
  isModalOpen.value = false;
}

onMounted(() => {
  if (window.location.hash.includes('contact')) {
    isModalOpen.value = true;
  }
});
</script>

