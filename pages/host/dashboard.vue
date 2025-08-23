<template>
  <div class="space-y-6">
    <!-- Статистические карточки -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <BuildingOfficeIcon class="h-8 w-8 text-blue-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Объекты
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ appStore.properties.length }}
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <ClipboardDocumentListIcon class="h-8 w-8 text-green-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Уборки сегодня
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ todaysJobs.length }}
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <StarIcon class="h-8 w-8 text-yellow-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Средний рейтинг
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ averageRating }}
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <ExclamationTriangleIcon class="h-8 w-8 text-red-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Требуют внимания
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ issuesCount }}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Ближайшие уборки -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Ближайшие уборки</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="job in upcomingJobs.slice(0, 5)" 
              :key="job.id"
              class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-900 dark:text-white">{{ job.propertyAddress }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ formatDate(job.date) }} в {{ job.timeWindow.start }}
                </p>
                <div class="flex items-center mt-2">
                  <span 
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getStatusColor(job.status)"
                  >
                    {{ getStatusText(job.status) }}
                  </span>
                  <span v-if="job.cleaner" class="ml-2 text-sm text-gray-500 dark:text-gray-400">
                    {{ job.cleaner.name }}
                  </span>
                </div>
              </div>
              <div class="text-right">
                <p class="text-lg font-semibold text-gray-900 dark:text-white">{{ job.price }}₽</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ job.duration }} мин</p>
              </div>
            </div>
            <div v-if="upcomingJobs.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              Нет запланированных уборок
            </div>
          </div>
        </div>
      </div>

      <!-- Состояние объектов -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Состояние объектов</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="property in appStore.properties" 
              :key="property.id"
              class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-900 dark:text-white">{{ property.address }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ property.type }}, {{ property.area }} м²</p>
                <div class="flex items-center mt-2 space-x-2">
                  <span 
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getPropertyStatusColor(property.status)"
                  >
                    {{ getPropertyStatusText(property.status) }}
                  </span>
                  <span 
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getInventoryStatusColor(property.inventoryStatus)"
                  >
                    Инвентарь: {{ getInventoryStatusText(property.inventoryStatus) }}
                  </span>
                </div>
              </div>
              <div class="text-right">
                <div class="flex items-center">
                  <StarIcon class="h-4 w-4 text-yellow-400 mr-1" />
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{{ property.rating }}</span>
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  Последняя уборка: {{ formatDate(property.lastCleaning) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Быстрые действия -->
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Быстрые действия</h3>
      </div>
      <div class="p-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <NuxtLink
            to="/host/properties/add"
            class="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <PlusIcon class="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <div>
              <p class="font-medium text-blue-900 dark:text-blue-100">Добавить объект</p>
              <p class="text-sm text-blue-700 dark:text-blue-300">Новая квартира</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/host/cleaners"
            class="flex items-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <MagnifyingGlassIcon class="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
            <div>
              <p class="font-medium text-green-900 dark:text-green-100">Найти клинера</p>
              <p class="text-sm text-green-700 dark:text-green-300">Поиск исполнителей</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/host/calendar"
            class="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <CalendarIcon class="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
            <div>
              <p class="font-medium text-purple-900 dark:text-purple-100">Импорт календаря</p>
              <p class="text-sm text-purple-700 dark:text-purple-300">Синхронизация</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  BuildingOfficeIcon,
  ClipboardDocumentListIcon,
  StarIcon,
  ExclamationTriangleIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  CalendarIcon
} from '@heroicons/vue/24/outline'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const appStore = useAppStore()

// Вычисляемые значения для статистики
const todaysJobs = computed(() => appStore.todaysJobs)
const upcomingJobs = computed(() => appStore.upcomingJobs)

const averageRating = computed(() => {
  const ratings = appStore.properties.map(p => p.rating)
  const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length
  return avg ? avg.toFixed(1) : '0.0'
})

const issuesCount = computed(() => {
  // Подсчёт проблем: низкий инвентарь, просроченные уборки и т.д.
  let issues = 0
  appStore.properties.forEach(property => {
    if (property.inventoryStatus === 'low') issues++
  })
  appStore.cleaningJobs.forEach(job => {
    if (job.status === 'disputed') issues++
  })
  return issues
})

// Форматирование дат
const formatDate = (dateString) => {
  return format(new Date(dateString), 'dd MMM', { locale: ru })
}

// Статусы заданий
const getStatusColor = (status) => {
  const colors = {
    scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    in_progress: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    disputed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }
  return colors[status] || colors.scheduled
}

const getStatusText = (status) => {
  const texts = {
    scheduled: 'Запланировано',
    in_progress: 'В процессе',
    completed: 'Завершено',
    disputed: 'Спор'
  }
  return texts[status] || 'Неизвестно'
}

// Статусы объектов
const getPropertyStatusColor = (status) => {
  const colors = {
    occupied: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    cleaning_scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    available: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
  }
  return colors[status] || colors.available
}

const getPropertyStatusText = (status) => {
  const texts = {
    occupied: 'Занято',
    cleaning_scheduled: 'Уборка назначена',
    available: 'Свободно'
  }
  return texts[status] || 'Неизвестно'
}

// Статусы инвентаря
const getInventoryStatusColor = (status) => {
  const colors = {
    good: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    low: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    empty: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }
  return colors[status] || colors.good
}

const getInventoryStatusText = (status) => {
  const texts = {
    good: 'В порядке',
    low: 'Заканчивается',
    empty: 'Пусто'
  }
  return texts[status] || 'Неизвестно'
}
</script>
