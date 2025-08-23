<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
    <div class="flex items-center">
      <div class="flex-shrink-0">
        <component :is="icon" class="h-8 w-8" :class="iconColor" />
      </div>
      <div class="ml-5 w-0 flex-1">
        <dl>
          <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
            {{ label }}
          </dt>
          <dd class="text-2xl font-bold text-gray-900 dark:text-white">
            {{ value }}
          </dd>
          <dd v-if="subtitle" class="text-sm" :class="subtitleColor">
            {{ subtitle }}
          </dd>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: [Object, Function],
    required: true
  },
  iconColor: {
    type: String,
    default: 'text-blue-600'
  },
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  subtitle: {
    type: String,
    default: null
  },
  subtitleColor: {
    type: String,
    default: 'text-gray-600 dark:text-gray-400'
  }
})
</script>
