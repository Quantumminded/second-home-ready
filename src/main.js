import { createApp } from 'vue';
import App from './App.vue';
import { i18n } from './i18n';
import './styles/main.css';

const app = createApp(App);

// Simple scroll-reveal directive using IntersectionObserver.
// Adds .reveal and toggles .is-visible when the element enters the viewport.
if (typeof window !== 'undefined') {
  const observers = new WeakMap();

  app.directive('reveal', {
    mounted(el) {
      el.classList.add('reveal');

      if (!('IntersectionObserver' in window)) {
        // Fallback for very old browsers
        el.classList.add('is-visible');
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.classList.add('is-visible');
              observer.unobserve(el);
            }
          });
        },
        {
          threshold: 0.15
        }
      );

      observer.observe(el);
      observers.set(el, observer);
    },
    unmounted(el) {
      const observer = observers.get(el);
      if (observer) {
        observer.unobserve(el);
        observers.delete(el);
      }
    }
  });
}

app.use(i18n);

app.mount('#app');

