<template>
  <div class="space-y-10">
    <!-- Герой секция -->
    <section class="py-10 md:py-20 text-center">
      <h1 class="text-4xl md:text-6xl font-bold mb-4">Добро пожаловать на мой сайт</h1>
      <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">Я создаю современные веб-приложения и сайты с использованием передовых технологий</p>
      <div class="flex flex-col md:flex-row justify-center gap-4 md:gap-6">
        <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
          Связаться со мной
        </button>
        <button class="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 font-semibold py-2 px-6 rounded-lg transition-colors">
          Смотреть проекты
        </button>
      </div>
    </section>

    <!-- Секция с преимуществами -->
    <section class="py-10 bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <div class="container mx-auto">
        <h2 class="text-3xl font-bold text-center mb-10">Мои навыки</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          <div class="text-center p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div class="w-16 h-16 mx-auto mb-4 text-blue-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Фронтенд разработка</h3>
            <p>Vue.js, Nuxt, React, HTML5, CSS3, JavaScript, TypeScript</p>
          </div>
          <div class="text-center p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div class="w-16 h-16 mx-auto mb-4 text-green-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Бэкенд разработка</h3>
            <p>Node.js, Express, MongoDB, PostgreSQL, REST API, GraphQL</p>
          </div>
          <div class="text-center p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div class="w-16 h-16 mx-auto mb-4 text-purple-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">UI/UX дизайн</h3>
            <p>Figma, Tailwind CSS, Responsive Design, User Experience</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Последние проекты -->
    <section class="py-10">
      <h2 class="text-3xl font-bold text-center mb-10">Последние проекты</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 3" :key="i" class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
          <div class="h-48 bg-gray-300 dark:bg-gray-700"></div>
          <div class="p-6">
            <h3 class="text-xl font-semibold mb-2">Проект {{ i }}</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">Краткое описание проекта с использованием технологий Vue, Nuxt, и Tailwind CSS.</p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">Vue.js</span>
              <span class="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">Nuxt</span>
              <span class="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full">Tailwind</span>
            </div>
            <button class="text-blue-500 hover:text-blue-700 font-medium">Подробнее &rarr;</button>
          </div>
        </div>
      </div>
      <div class="text-center mt-8">
        <button class="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-semibold py-2 px-6 rounded-lg transition-colors">
          Все проекты
        </button>
      </div>
    </section>

    <!-- Контактная форма -->
    <section class="py-10 bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-10">Связаться со мной</h2>
        <div class="max-w-2xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium mb-1">Имя</label>
              <input type="text" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Email</label>
              <input type="email" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium mb-1">Сообщение</label>
              <textarea rows="4" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"></textarea>
            </div>
          </div>
          <div class="mt-6 text-center">
            <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-8 rounded-lg transition-colors">
              Отправить
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})
</script> 