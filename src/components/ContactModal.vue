<template>
  <teleport to="body">
    <div
      v-if="visible"
      class="modal-backdrop"
      @click.self="handleClose"
    >
      <div
        ref="modalRef"
        class="modal"
        role="dialog"
        aria-modal="true"
        :aria-label="t('form.title')"
      >
        <div class="modal__header">
          <div>
            <h2 class="modal__title">
              {{ t('form.title') }}
            </h2>
            <p class="modal__description">
              {{ t('form.description') }}
            </p>
          </div>
          <button
            type="button"
            class="modal__close"
            @click="handleClose"
            :aria-label="t('common.close')"
          >
            ×
          </button>
        </div>

        <form @submit.prevent="onSubmit">
          <div class="form-grid">
            <!-- Full name (required) -->
            <div class="form-field">
              <label class="form-label">
                {{ t('form.nameLabel') }} <span>*</span>
              </label>
              <input
                v-model.trim="form.name"
                type="text"
                class="form-input"
                :placeholder="t('form.namePlaceholder')"
                @blur="touched.name = true"
              />
              <p v-if="touched.name && !form.name" class="form-error">
                {{ t('form.validation.nameRequired') }}
              </p>
            </div>

            <!-- Email (optional) -->
            <div class="form-field">
              <label class="form-label">
                {{ t('form.emailLabel') }}
              </label>
              <input
                v-model.trim="form.email"
                type="email"
                class="form-input"
                :placeholder="t('form.emailPlaceholder')"
              />
            </div>

            <!-- Property location (required) -->
            <div class="form-field">
              <label class="form-label">
                {{ t('form.locationLabel') }} <span>*</span>
              </label>
              <input
                v-model.trim="form.location"
                type="text"
                class="form-input"
                :placeholder="t('form.locationPlaceholder')"
                @blur="touched.location = true"
              />
              <p v-if="touched.location && !form.location" class="form-error">
                {{ t('form.validation.locationRequired') }}
              </p>
            </div>

            <!-- Arrival date (required) -->
            <div class="form-field">
              <label class="form-label">
                {{ t('form.dateLabel') }} <span>*</span>
              </label>
              <input
                v-model="form.date"
                type="date"
                class="form-input"
                :placeholder="t('form.datePlaceholder')"
                @blur="touched.date = true"
              />
              <p v-if="touched.date && !form.date" class="form-error">
                {{ t('form.validation.dateRequired') }}
              </p>
            </div>

            <!-- Message (optional) -->
            <div class="form-field">
              <label class="form-label">
                {{ t('form.messageLabel') }}
              </label>
              <textarea
                v-model.trim="form.message"
                class="form-textarea"
                :placeholder="t('form.messagePlaceholder')"
              />
            </div>
          </div>

          <div class="form-actions">
            <button
              type="button"
              class="btn btn--ghost"
              @click="handleClose"
            >
              {{ t('form.cancel') }}
            </button>
            <button
              type="submit"
              class="btn btn--primary"
              :disabled="!isValid"
            >
              {{ t('form.submit') }}
            </button>
          </div>

          <p class="modal__footer-note">
            {{ t('form.successNote') }}
          </p>
        </form>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);

const { t, locale } = useI18n();

const modalRef = ref(null);

// Reactive form state
const form = reactive({
  name: '',
  email: '',
  location: '',
  date: '',
  message: ''
});

// Track which fields were touched for inline validation
const touched = reactive({
  name: false,
  location: false,
  date: false
});

// Derived validity for required fields
const isValid = computed(() => {
  return Boolean(form.name && form.location && form.date);
});

// Reset touched flags and focus when the modal opens
watch(
  () => props.visible,
  (val) => {
    if (val) {
      touched.name = false;
      touched.location = false;
      touched.date = false;

      requestAnimationFrame(() => {
        if (modalRef.value) {
          const input = modalRef.value.querySelector('input');
          if (input) input.focus();
        }
      });
    }
  }
);

// Localized intro per language for more natural tone
function buildMessage() {
  const l = locale.value;

  let intro;
  if (l === 'de') {
    intro =
      'Guten Tag, ich interessiere mich für den Service Second Home Ready und möchte meine nächste Anreise planen.';
  } else if (l === 'it') {
    intro =
      'Buongiorno, sono interessato al servizio Second Home Ready e vorrei organizzare la preparazione della mia prossima visita.';
  } else {
    intro =
      'Hello, I am interested in the Second Home Ready service and would like to plan the preparation for my next stay.';
  }

  const lines = [
    intro,
    '',
    `Name: ${form.name}`,
    form.email ? `Email: ${form.email}` : null,
    `Property location: ${form.location}`,
    `Arrival date: ${form.date}`,
    form.message ? `Message: ${form.message}` : null
  ].filter(Boolean);

  return lines.join('\n');
}

function onSubmit() {
  // Mark all required fields as touched
  touched.name = true;
  touched.location = true;
  touched.date = true;

  if (!isValid.value) return;

  // WhatsApp number in international format, no + or spaces
  const phone = '4915731487217'; // 004915731487217
  const text = encodeURIComponent(buildMessage());
  const url = `https://wa.me/${phone}?text=${text}`;

  window.open(url, '_blank', 'noopener,noreferrer');
}

function handleClose() {
  emit('close');
}

// Close on ESC key
function onKeydown(e) {
  if (e.key === 'Escape' && props.visible) {
    handleClose();
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

