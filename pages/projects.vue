<template>
  <div class="max-w-7xl mx-auto">
    <section class="text-center py-10">
      <h1 class="text-4xl md:text-5xl font-bold mb-4">Мои проекты</h1>
      <div class="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
      <p class="text-lg max-w-2xl mx-auto mb-12">
        Вот некоторые из проектов, над которыми я работал. Каждый проект был создан с использованием современных технологий и методологий разработки.
      </p>

      <!-- Фильтры проектов -->
      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button 
          v-for="category in ['Все', 'Веб-приложения', 'Сайты', 'Мобильные']" 
          :key="category"
          class="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-blue-500 hover:text-white transition-colors"
          :class="{ 'bg-blue-500 text-white': selectedCategory === category }"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </div>
    </section>

    <!-- Проекты в виде сетки -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      <div v-for="project in filteredProjects" :key="project.id" class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
        <div class="h-48 bg-gray-300 dark:bg-gray-700 relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
            <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
              Подробнее
            </button>
          </div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-2">{{ project.title }}</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-4">{{ project.description }}</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span 
              v-for="tech in project.technologies" 
              :key="tech"
              class="px-2 py-1 text-xs rounded-full"
              :class="getTechClass(tech)"
            >
              {{ tech }}
            </span>
          </div>
          <div class="flex justify-between">
            <button class="text-blue-500 hover:text-blue-700 font-medium">Подробнее</button>
            <a href="#" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Секция CTA -->
    <section class="text-center py-12 mb-10 bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <h2 class="text-2xl font-bold mb-4">Давайте работать вместе над вашим проектом</h2>
      <p class="max-w-2xl mx-auto mb-8 text-gray-600 dark:text-gray-400">
        Если у вас есть проект, над которым вы хотели бы поработать, я буду рад обсудить детали и помочь воплотить ваши идеи в жизнь.
      </p>
      <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-8 rounded-lg transition-colors">
        Связаться со мной
      </button>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
definePageMeta({
  layout: 'default'
})

const selectedCategory = ref('Все');

const projects = [
  {
    id: 1,
    title: 'Интернет-магазин',
    description: 'Современный интернет-магазин с каталогом товаров, корзиной и системой оплаты.',
    category: 'Веб-приложения',
    technologies: ['Vue.js', 'Nuxt', 'Tailwind']
  },
  {
    id: 2,
    title: 'Корпоративный сайт',
    description: 'Респонсивный корпоративный сайт с продвинутой анимацией и производительностью.',
    category: 'Сайты',
    technologies: ['Vue.js', 'GSAP', 'Tailwind']
  },
  {
    id: 3,
    title: 'Мобильное приложение',
    description: 'Гибридное мобильное приложение для Android и iOS с синхронизацией данных.',
    category: 'Мобильные',
    technologies: ['Vue.js', 'Ionic', 'Capacitor']
  },
  {
    id: 4,
    title: 'Система управления контентом',
    description: 'CMS с панелью администратора и редактором контента для контент-менеджеров.',
    category: 'Веб-приложения',
    technologies: ['Nuxt', 'Node.js', 'MongoDB']
  },
  {
    id: 5,
    title: 'Лендинг для стартапа',
    description: 'Высококонверсионный лендинг с интеграцией сервисов аналитики и сбора лидов.',
    category: 'Сайты',
    technologies: ['Nuxt', 'Tailwind', 'Firebase']
  },
  {
    id: 6,
    title: 'Дашборд аналитики',
    description: 'Интерактивная панель аналитики с визуализацией данных в реальном времени.',
    category: 'Веб-приложения',
    technologies: ['Vue.js', 'D3.js', 'Express']
  }
];

const filteredProjects = computed(() => {
  if (selectedCategory === 'Все') {
    return projects;
  }
  return projects.filter(project => project.category === selectedCategory);
});

function getTechClass(tech) {
  const classes = {
    'Vue.js': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    'Nuxt': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    'Tailwind': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
    'Node.js': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
    'MongoDB': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    'Express': 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
    'GSAP': 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
    'Firebase': 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
    'D3.js': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
    'Ionic': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
    'Capacitor': 'bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200'
  };
  
  return classes[tech] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
}
</script> 