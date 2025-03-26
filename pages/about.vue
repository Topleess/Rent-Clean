<template>
  <div class="max-w-4xl mx-auto space-y-10">
    <section class="text-center py-10">
      <h1 class="text-4xl md:text-5xl font-bold mb-4">Обо мне</h1>
      <div class="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
      <div class="mb-8">
        <div class="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-300 dark:bg-gray-700 mx-auto mb-4 overflow-hidden">
          <!-- Здесь будет фото -->
        </div>
        <h2 class="text-2xl font-bold">Имя Фамилия</h2>
        <p class="text-gray-600 dark:text-gray-400">Веб-разработчик</p>
      </div>
      <p class="text-lg max-w-2xl mx-auto">
        Я веб-разработчик с опытом создания современных, отзывчивых и функциональных веб-приложений. 
        Специализируюсь на стеке Vue.js, Nuxt и Tailwind CSS.
      </p>
    </section>

    <section class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
      <h2 class="text-2xl font-bold mb-6">Мой опыт</h2>
      <div class="space-y-8">
        <div class="flex flex-col md:flex-row">
          <div class="md:w-1/3 mb-4 md:mb-0">
            <span class="text-sm text-gray-500 dark:text-gray-400">2020 — Настоящее время</span>
          </div>
          <div class="md:w-2/3">
            <h3 class="text-xl font-semibold">Старший Frontend-разработчик</h3>
            <p class="text-blue-600 dark:text-blue-400 mb-2">Компания ABC</p>
            <p>Разработка и поддержка веб-приложений с использованием Vue.js и Nuxt. Внедрение современных подходов к разработке и оптимизация производительности.</p>
          </div>
        </div>
        <div class="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row">
          <div class="md:w-1/3 mb-4 md:mb-0">
            <span class="text-sm text-gray-500 dark:text-gray-400">2018 — 2020</span>
          </div>
          <div class="md:w-2/3">
            <h3 class="text-xl font-semibold">Frontend-разработчик</h3>
            <p class="text-blue-600 dark:text-blue-400 mb-2">Компания XYZ</p>
            <p>Работа над клиентской частью веб-проектов. Реализация адаптивных интерфейсов и взаимодействие с REST API.</p>
          </div>
        </div>
        <div class="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row">
          <div class="md:w-1/3 mb-4 md:mb-0">
            <span class="text-sm text-gray-500 dark:text-gray-400">2016 — 2018</span>
          </div>
          <div class="md:w-2/3">
            <h3 class="text-xl font-semibold">Младший разработчик</h3>
            <p class="text-blue-600 dark:text-blue-400 mb-2">Компания DEF</p>
            <p>Начало карьеры в веб-разработке. Участие в разработке веб-сайтов с использованием HTML, CSS и JavaScript.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
      <h2 class="text-2xl font-bold mb-6">Образование</h2>
      <div class="space-y-8">
        <div class="flex flex-col md:flex-row">
          <div class="md:w-1/3 mb-4 md:mb-0">
            <span class="text-sm text-gray-500 dark:text-gray-400">2012 — 2016</span>
          </div>
          <div class="md:w-2/3">
            <h3 class="text-xl font-semibold">Университет технологий</h3>
            <p class="text-blue-600 dark:text-blue-400 mb-2">Бакалавр компьютерных наук</p>
            <p>Изучение принципов программирования, алгоритмов, баз данных и разработки программного обеспечения.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
      <h2 class="text-2xl font-bold mb-6">Навыки</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <h3 class="font-semibold mb-3">Frontend</h3>
          <div class="space-y-2">
            <div>
              <div class="flex justify-between mb-1">
                <span>Vue.js / Nuxt</span>
                <span>95%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-blue-500 rounded-full" style="width: 95%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>JavaScript / TypeScript</span>
                <span>90%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-blue-500 rounded-full" style="width: 90%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>HTML5 / CSS3</span>
                <span>95%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-blue-500 rounded-full" style="width: 95%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>Tailwind CSS</span>
                <span>95%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-blue-500 rounded-full" style="width: 95%"></div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 class="font-semibold mb-3">Backend</h3>
          <div class="space-y-2">
            <div>
              <div class="flex justify-between mb-1">
                <span>Node.js</span>
                <span>80%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-green-500 rounded-full" style="width: 80%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>Express</span>
                <span>75%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-green-500 rounded-full" style="width: 75%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>REST API</span>
                <span>85%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-green-500 rounded-full" style="width: 85%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span>Базы данных</span>
                <span>70%</span>
              </div>
              <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div class="h-2 bg-green-500 rounded-full" style="width: 70%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="text-center py-6">
      <h2 class="text-2xl font-bold mb-6">Давайте работать вместе</h2>
      <p class="mb-6">Если вы заинтересованы в сотрудничестве или у вас есть вопросы, не стесняйтесь связаться со мной</p>
      <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-8 rounded-lg transition-colors">
        Связаться
      </button>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})
</script> 