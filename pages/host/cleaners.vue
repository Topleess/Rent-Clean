<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Поиск клинеров</h1>
    <p class="text-gray-600 dark:text-gray-400">Демо-страница поиска клинеров и компаний.</p>
    <div class="card p-6">
      <p class="text-sm text-gray-500 dark:text-gray-400">Здесь будут фильтры и список исполнителей.</p>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})
</script>


