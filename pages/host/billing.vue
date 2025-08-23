<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Биллинг</h1>
    <p class="text-gray-600 dark:text-gray-400">Демо-страница платежей и подписок.</p>
    <div class="card p-6">
      <p class="text-sm text-gray-500 dark:text-gray-400">Здесь будет история списаний, счета и способы оплаты.</p>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})
</script>


