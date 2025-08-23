<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center"
      @click.self="close"
    >
      <div 
        class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-screen overflow-y-auto"
        :class="sizeClasses"
      >
        <!-- Заголовок -->
        <div v-if="title || $slots.header" class="flex items-center justify-between mb-4">
          <div class="flex-1">
            <slot name="header">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
                {{ title }}
              </h3>
            </slot>
          </div>
          <button
            v-if="closable"
            @click="close"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 ml-4"
          >
            <XMarkIcon class="h-6 w-6" />
          </button>
        </div>

        <!-- Содержимое -->
        <div class="mb-6">
          <slot />
        </div>

        <!-- Футер -->
        <div v-if="$slots.footer" class="flex justify-end space-x-3">
          <slot name="footer" :close="close" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: null
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl', 'full'].includes(value)
  },
  closable: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'close'])

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-full mx-8'
  }
  
  return sizes[props.size] || sizes.md
})

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}
</script>
