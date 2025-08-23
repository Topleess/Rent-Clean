<template>
  <div class="space-y-6">
    <!-- Текущая задача -->
    <div v-if="currentTask" class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-2xl font-bold">Текущая задача</h2>
        <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
          В процессе
        </span>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 class="text-lg font-semibold mb-2">{{ currentTask.propertyAddress }}</h3>
          <div class="space-y-2 text-sm opacity-90">
            <div class="flex items-center">
              <ClockIcon class="h-4 w-4 mr-2" />
              Окно: {{ currentTask.timeWindow.start }} - {{ currentTask.timeWindow.end }}
            </div>
            <div class="flex items-center">
              <BanknotesIcon class="h-4 w-4 mr-2" />
              Оплата: {{ currentTask.price }}₽
            </div>
            <div class="flex items-center">
              <ClockIcon class="h-4 w-4 mr-2" />
              Длительность: {{ currentTask.duration }} мин
            </div>
          </div>
        </div>
        
        <div class="flex flex-col space-y-3">
          <button
            @click="startTask"
            class="bg-white text-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Чек-ин (начать работу)
          </button>
          <button
            @click="navigateToProperty"
            class="bg-white bg-opacity-20 border border-white border-opacity-30 text-white font-semibold py-2 px-4 rounded-lg hover:bg-opacity-30 transition-colors"
          >
            Построить маршрут
          </button>
          <button
            @click="reportIssue"
            class="bg-red-500 bg-opacity-80 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
          >
            Сообщить о проблеме
          </button>
        </div>
      </div>

      <!-- Прогресс-бар времени -->
      <div class="mt-6">
        <div class="flex justify-between text-sm mb-2">
          <span>До начала окна</span>
          <span>{{ timeToStart }}</span>
        </div>
        <div class="w-full bg-white bg-opacity-20 rounded-full h-2">
          <div 
            class="bg-white h-2 rounded-full transition-all duration-300"
            :style="{ width: `${timeProgress}%` }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Статистические карточки -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <CheckCircleIcon class="h-6 w-6 text-green-500" />
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Выполнено</p>
            <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ completedJobs }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <StarIcon class="h-6 w-6 text-yellow-500" />
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Рейтинг</p>
            <p class="text-lg font-semibold text-gray-900 dark:text-white">4.9</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <BanknotesIcon class="h-6 w-6 text-blue-500" />
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Заработано</p>
            <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ totalEarnings }}₽</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <ClockIcon class="h-6 w-6 text-purple-500" />
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Вовремя</p>
            <p class="text-lg font-semibold text-gray-900 dark:text-white">98%</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Задачи на сегодня -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Задачи на сегодня</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="task in todaysTasks" 
              :key="task.id"
              class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-900 dark:text-white">{{ task.propertyAddress }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ task.timeWindow.start }} - {{ task.timeWindow.end }}
                </p>
                <div class="flex items-center mt-2">
                  <span 
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getTaskStatusColor(task.status)"
                  >
                    {{ getTaskStatusText(task.status) }}
                  </span>
                </div>
              </div>
              <div class="text-right ml-4">
                <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ task.price }}₽</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ task.duration }} мин</p>
              </div>
            </div>
            <div v-if="todaysTasks.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              Нет задач на сегодня
            </div>
          </div>
        </div>
      </div>

      <!-- Доступные заказы -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Доступные заказы</h3>
          <NuxtLink
            to="/cleaner/jobs"
            class="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Все заказы →
          </NuxtLink>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="job in availableJobs.slice(0, 3)" 
              :key="job.id"
              class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-900 dark:text-white">{{ job.propertyAddress }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ formatDate(job.date) }} в {{ job.timeWindow.start }}
                </p>
                <p class="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  {{ calculateDistance(job) }} км от вас
                </p>
              </div>
              <div class="text-right ml-4">
                <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ job.price }}₽</p>
                <button
                  @click="takeJob(job)"
                  class="mt-1 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded transition-colors"
                >
                  Взять
                </button>
              </div>
            </div>
            <div v-if="availableJobs.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              Нет доступных заказов
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Быстрые действия -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Быстрые действия</h3>
      </div>
      <div class="p-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <NuxtLink
            to="/cleaner/jobs"
            class="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <MagnifyingGlassIcon class="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <div>
              <p class="font-medium text-blue-900 dark:text-blue-100">Поиск заказов</p>
              <p class="text-sm text-blue-700 dark:text-blue-300">Найти работу</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/cleaner/wallet"
            class="flex items-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <CreditCardIcon class="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
            <div>
              <p class="font-medium text-green-900 dark:text-green-100">Кошелёк</p>
              <p class="text-sm text-green-700 dark:text-green-300">Баланс: {{ walletBalance }}₽</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/cleaner/training"
            class="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <AcademicCapIcon class="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
            <div>
              <p class="font-medium text-purple-900 dark:text-purple-100">Обучение</p>
              <p class="text-sm text-purple-700 dark:text-purple-300">Видео и советы</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  ClockIcon,
  BanknotesIcon,
  CheckCircleIcon,
  StarIcon,
  MagnifyingGlassIcon,
  CreditCardIcon,
  AcademicCapIcon
} from '@heroicons/vue/24/outline'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const appStore = useAppStore()

// Текущая задача (симуляция)
const currentTask = ref({
  id: 1,
  propertyAddress: 'ул. Тверская, 15, кв. 42',
  timeWindow: { start: '14:00', end: '16:00' },
  price: 2500,
  duration: 120,
  status: 'in_progress'
})

// Статистика клинера
const completedJobs = ref(156)
const totalEarnings = ref(247800)
const walletBalance = ref(12500)

// Таймер для текущей задачи
const timeToStart = ref('1ч 23мин')
const timeProgress = ref(65)

// Задачи на сегодня
const todaysTasks = computed(() => {
  return appStore.todaysJobs.filter(job => job.cleaner?.id === 1) // ID текущего клинера
})

// Доступные заказы
const availableJobs = computed(() => {
  return appStore.cleaningJobs.filter(job => !job.cleaner && !job.company && job.status === 'scheduled')
})

// Форматирование даты (без date-fns)
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'short'
  })
}

// Статусы задач
const getTaskStatusColor = (status) => {
  const colors = {
    scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    in_progress: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
  }
  return colors[status] || colors.scheduled
}

const getTaskStatusText = (status) => {
  const texts = {
    scheduled: 'Запланировано',
    in_progress: 'В процессе',
    completed: 'Завершено'
  }
  return texts[status] || 'Неизвестно'
}

// Расчёт расстояния (симуляция)
const calculateDistance = (job) => {
  return Math.floor(Math.random() * 15) + 1
}

// Действия
const startTask = () => {
  alert('Чек-ин выполнен! Начинайте работу.')
  currentTask.value.status = 'in_progress'
}

const navigateToProperty = () => {
  alert('Открывается навигация к объекту...')
}

const reportIssue = () => {
  alert('Форма сообщения о проблеме...')
}

const takeJob = (job) => {
  // Назначаем клинера на задачу
  appStore.updateJob(job.id, {
    cleaner: { id: 1, name: 'Мария Иванова', rating: 4.9 }
  })
  alert(`Заказ взят! Адрес: ${job.propertyAddress}`)
}

// Обновление таймера
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    // Здесь можно добавить реальную логику обновления времени
    const progress = Math.max(0, timeProgress.value - 0.1)
    timeProgress.value = progress
  }, 60000) // Обновляем каждую минуту
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>
