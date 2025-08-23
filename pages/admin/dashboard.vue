<template>
  <div class="space-y-6">
    <!-- Системная статистика -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <UsersIcon class="h-8 w-8 text-blue-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Всего пользователей
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ totalUsers }}
              </dd>
              <dd class="text-sm text-green-600 dark:text-green-400">
                +{{ newUsersToday }} сегодня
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
                Уборок за день
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ dailyJobs }}
              </dd>
              <dd class="text-sm text-gray-600 dark:text-gray-400">
                {{ completionRate }}% завершено
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <BanknotesIcon class="h-8 w-8 text-purple-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Оборот за день
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ dailyRevenue }}₽
              </dd>
              <dd class="text-sm text-gray-600 dark:text-gray-400">
                Комиссия: {{ dailyCommission }}₽
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <ChartBarIcon class="h-8 w-8 text-yellow-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Средний AI-скор
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ averageAIScore }}
              </dd>
              <dd class="text-sm text-gray-600 dark:text-gray-400">
                {{ aiTrend > 0 ? '+' : '' }}{{ aiTrend }}% к вчера
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- График роста -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Динамика роста</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Новые хосты</span>
              <span class="text-sm font-bold text-blue-600 dark:text-blue-400">+24</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full" style="width: 78%"></div>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Новые клинеры</span>
              <span class="text-sm font-bold text-green-600 dark:text-green-400">+18</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div class="bg-green-600 h-2 rounded-full" style="width: 65%"></div>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Новые компании</span>
              <span class="text-sm font-bold text-purple-600 dark:text-purple-400">+3</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div class="bg-purple-600 h-2 rounded-full" style="width: 45%"></div>
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div class="text-center">
              <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ totalGrowth }}%</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">Общий рост за месяц</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Системные алерты -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Системные уведомления</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="alert in systemAlerts" 
              :key="alert.id"
              class="flex items-start p-4 rounded-lg"
              :class="getAlertColor(alert.type)"
            >
              <component 
                :is="getAlertIcon(alert.type)" 
                class="h-6 w-6 mr-3 flex-shrink-0"
                :class="getAlertIconColor(alert.type)"
              />
              <div class="flex-1">
                <p class="font-medium text-gray-900 dark:text-white">{{ alert.title }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">{{ alert.message }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">{{ formatTime(alert.time) }}</p>
              </div>
              <button
                @click="dismissAlert(alert.id)"
                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <XMarkIcon class="h-5 w-5" />
              </button>
            </div>
            <div v-if="systemAlerts.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              Нет системных уведомлений
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Активность и споры -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Последняя активность -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Последняя активность</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="activity in recentActivity" 
              :key="activity.id"
              class="flex items-start"
            >
              <div class="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div class="ml-3 flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{ activity.action }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  {{ activity.user }} • {{ formatTime(activity.time) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Споры и жалобы -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Споры и жалобы</h3>
          <span class="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {{ disputes.length }} активных
          </span>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="dispute in disputes" 
              :key="dispute.id"
              class="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <p class="font-medium text-gray-900 dark:text-white">{{ dispute.title }}</p>
                  <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">{{ dispute.description }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    {{ dispute.complainant }} vs {{ dispute.defendant }}
                  </p>
                </div>
                <div class="flex space-x-2 ml-4">
                  <button
                    @click="resolveDispute(dispute)"
                    class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs transition-colors"
                  >
                    Решить
                  </button>
                  <button
                    @click="viewDisputeDetails(dispute)"
                    class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors"
                  >
                    Подробнее
                  </button>
                </div>
              </div>
            </div>
            <div v-if="disputes.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              Нет активных споров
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
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <NuxtLink
            to="/admin/users"
            class="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <UsersIcon class="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <div>
              <p class="font-medium text-blue-900 dark:text-blue-100">Пользователи</p>
              <p class="text-sm text-blue-700 dark:text-blue-300">Управление</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/admin/analytics"
            class="flex items-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <ChartBarIcon class="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
            <div>
              <p class="font-medium text-green-900 dark:text-green-100">Аналитика</p>
              <p class="text-sm text-green-700 dark:text-green-300">Отчёты</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/admin/ai"
            class="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <CogIcon class="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
            <div>
              <p class="font-medium text-purple-900 dark:text-purple-100">AI система</p>
              <p class="text-sm text-purple-700 dark:text-purple-300">Настройки</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/admin/settings"
            class="flex items-center p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
          >
            <Cog6ToothIcon class="h-8 w-8 text-orange-600 dark:text-orange-400 mr-3" />
            <div>
              <p class="font-medium text-orange-900 dark:text-orange-100">Система</p>
              <p class="text-sm text-orange-700 dark:text-orange-300">Конфигурация</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  UsersIcon,
  ClipboardDocumentListIcon,
  BanknotesIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XMarkIcon,
  CogIcon,
  Cog6ToothIcon
} from '@heroicons/vue/24/outline'
// Убираем тяжелые импорты date-fns для улучшения производительности

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

// Системная статистика
const totalUsers = ref(2847)
const newUsersToday = ref(23)
const dailyJobs = ref(156)
const completionRate = ref(94)
const dailyRevenue = ref(387500)
const dailyCommission = ref(58125)
const averageAIScore = ref(87)
const aiTrend = ref(2.3)
const totalGrowth = ref(28)

// Системные алерты
const systemAlerts = ref([
  {
    id: 1,
    type: 'warning',
    title: 'Высокая нагрузка на сервер',
    message: 'CPU использование превышает 85% в течение последних 30 минут',
    time: new Date().toISOString()
  },
  {
    id: 2,
    type: 'info',
    title: 'Обновление AI модели',
    message: 'Запланировано обновление модели распознавания изображений на 02:00',
    time: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 3,
    type: 'success',
    title: 'Резервное копирование завершено',
    message: 'Ежедневное резервное копирование базы данных выполнено успешно',
    time: new Date(Date.now() - 7200000).toISOString()
  }
])

// Последняя активность
const recentActivity = ref([
  {
    id: 1,
    action: 'Новый пользователь зарегистрирован',
    user: 'host@example.com',
    time: new Date().toISOString()
  },
  {
    id: 2,
    action: 'Завершена уборка с высоким AI-скором (96)',
    user: 'cleaner@example.com',
    time: new Date(Date.now() - 900000).toISOString()
  },
  {
    id: 3,
    action: 'Создан новый объект недвижимости',
    user: 'host2@example.com',
    time: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: 4,
    action: 'Компания выиграла аукцион',
    user: 'company@example.com',
    time: new Date(Date.now() - 2700000).toISOString()
  }
])

// Споры
const disputes = ref([
  {
    id: 1,
    title: 'Спор о качестве уборки',
    description: 'Хост недоволен качеством уборки, требует повторную уборку',
    complainant: 'Владелец квартиры',
    defendant: 'Клинер Мария И.',
    time: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 2,
    title: 'Задержка оплаты',
    description: 'Клинер не получил оплату в течение 48 часов после завершения работы',
    complainant: 'Клинер Анна П.',
    defendant: 'Компания "Чистота"',
    time: new Date(Date.now() - 7200000).toISOString()
  }
])

// Функции для алертов
const getAlertColor = (type) => {
  const colors = {
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800',
    info: 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800',
    success: 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800',
    error: 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
  }
  return colors[type] || colors.info
}

const getAlertIcon = (type) => {
  const icons = {
    warning: ExclamationTriangleIcon,
    info: InformationCircleIcon,
    success: CheckCircleIcon,
    error: ExclamationTriangleIcon
  }
  return icons[type] || icons.info
}

const getAlertIconColor = (type) => {
  const colors = {
    warning: 'text-yellow-600 dark:text-yellow-400',
    info: 'text-blue-600 dark:text-blue-400',
    success: 'text-green-600 dark:text-green-400',
    error: 'text-red-600 dark:text-red-400'
  }
  return colors[type] || colors.info
}

// Форматирование времени (упрощенное для улучшения производительности)
const formatTime = (time) => {
  return new Date(time).toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Действия
const dismissAlert = (id) => {
  const index = systemAlerts.value.findIndex(alert => alert.id === id)
  if (index !== -1) {
    systemAlerts.value.splice(index, 1)
  }
}

const resolveDispute = (dispute) => {
  const index = disputes.value.findIndex(d => d.id === dispute.id)
  if (index !== -1) {
    disputes.value.splice(index, 1)
  }
  alert(`Спор "${dispute.title}" помечен как решённый`)
}

const viewDisputeDetails = (dispute) => {
  alert(`Подробности спора: ${dispute.description}`)
}
</script>
