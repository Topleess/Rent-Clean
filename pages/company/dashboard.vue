<template>
  <div class="space-y-6">
    <!-- KPI карточки -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <ClipboardDocumentListIcon class="h-8 w-8 text-blue-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Задачи сегодня
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ todaysTasks.length }}
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <CheckCircleIcon class="h-8 w-8 text-green-600" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                Выполнено вовремя
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ onTimePercentage }}%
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
                Средний AI-скор
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ averageAIScore }}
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
                Баланс
              </dt>
              <dd class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ companyBalance }}₽
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- График загрузки -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Загрузка по дням</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div v-for="(day, index) in weekLoadData" :key="index" class="flex items-center">
              <div class="w-20 text-sm font-medium text-gray-900 dark:text-white">{{ day.name }}</div>
              <div class="flex-1 mx-4">
                <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div 
                    class="h-3 rounded-full transition-all duration-300"
                    :class="getLoadColor(day.load)"
                    :style="{ width: `${day.load}%` }"
                  ></div>
                </div>
              </div>
              <div class="w-16 text-right text-sm text-gray-600 dark:text-gray-400">
                {{ day.tasks }} задач
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Команда -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Команда</h3>
          <NuxtLink
            to="/company/team"
            class="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Все сотрудники →
          </NuxtLink>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="member in teamMembers.slice(0, 5)" 
              :key="member.id"
              class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div class="flex items-center">
                <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-semibold text-sm">{{ member.initials }}</span>
                </div>
                <div class="ml-3">
                  <p class="font-medium text-gray-900 dark:text-white">{{ member.name }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ member.role }}</p>
                </div>
              </div>
              <div class="text-right">
                <div class="flex items-center">
                  <span 
                    class="w-3 h-3 rounded-full mr-2"
                    :class="getStatusColor(member.status)"
                  ></span>
                  <span class="text-sm text-gray-600 dark:text-gray-400">{{ getStatusText(member.status) }}</span>
                </div>
                <div class="flex items-center mt-1">
                  <StarIcon class="h-4 w-4 text-yellow-400 mr-1" />
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{{ member.rating }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Проблемные задачи -->
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Требуют внимания</h3>
      </div>
      <div class="p-6">
        <div class="space-y-4">
          <div 
            v-for="issue in problemTasks" 
            :key="issue.id"
            class="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
          >
            <div class="flex items-center">
              <ExclamationTriangleIcon class="h-6 w-6 text-red-500 mr-3" />
              <div>
                <p class="font-medium text-gray-900 dark:text-white">{{ issue.title }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ issue.description }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">{{ formatTime(issue.time) }}</p>
              </div>
            </div>
            <div class="flex space-x-2">
              <button
                @click="resolveIssue(issue)"
                class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Решить
              </button>
              <button
                @click="viewIssueDetails(issue)"
                class="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Подробнее
              </button>
            </div>
          </div>
          <div v-if="problemTasks.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
            Нет проблемных задач
          </div>
        </div>
      </div>
    </div>

    <!-- Аукцион и быстрые действия -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Активные аукционы -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Активные аукционы</h3>
          <NuxtLink
            to="/company/marketplace"
            class="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Все аукционы →
          </NuxtLink>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div 
              v-for="auction in activeAuctions.slice(0, 3)" 
              :key="auction.id"
              class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div class="flex items-center justify-between mb-2">
                <p class="font-medium text-gray-900 dark:text-white">{{ auction.address }}</p>
                <span class="text-sm text-red-600 dark:text-red-400 font-medium">
                  {{ auction.timeLeft }}
                </span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600 dark:text-gray-400">
                  {{ formatDate(auction.date) }} в {{ auction.time }}
                </span>
                <span class="font-semibold text-green-600 dark:text-green-400">
                  {{ auction.currentBid }}₽
                </span>
              </div>
              <button
                @click="makeBid(auction)"
                class="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm transition-colors"
              >
                Сделать ставку
              </button>
            </div>
            <div v-if="activeAuctions.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
              Нет активных аукционов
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
          <div class="space-y-4">
            <NuxtLink
              to="/company/tasks"
              class="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
            >
              <ClipboardDocumentListIcon class="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
              <div>
                <p class="font-medium text-blue-900 dark:text-blue-100">Управление задачами</p>
                <p class="text-sm text-blue-700 dark:text-blue-300">Назначить исполнителей</p>
              </div>
            </NuxtLink>

            <NuxtLink
              to="/company/team/add"
              class="flex items-center p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
            >
              <UserPlusIcon class="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
              <div>
                <p class="font-medium text-green-900 dark:text-green-100">Добавить сотрудника</p>
                <p class="text-sm text-green-700 dark:text-green-300">Расширить команду</p>
              </div>
            </NuxtLink>

            <NuxtLink
              to="/company/finances"
              class="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
            >
              <CreditCardIcon class="h-8 w-8 text-purple-600 dark:text-purple-400 mr-3" />
              <div>
                <p class="font-medium text-purple-900 dark:text-purple-100">Пополнить баланс</p>
                <p class="text-sm text-purple-700 dark:text-purple-300">Управление финансами</p>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  StarIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
  UserPlusIcon,
  CreditCardIcon
} from '@heroicons/vue/24/outline'
// Убрали date-fns для облегчения бандла

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const appStore = useAppStore()

// Данные компании
const companyBalance = ref(125000)
const onTimePercentage = ref(94)
const averageAIScore = ref(89)

// Задачи сегодня
const todaysTasks = computed(() => {
  return appStore.todaysJobs.filter(job => job.company?.id === 1)
})

// Данные загрузки по дням
const weekLoadData = ref([
  { name: 'Пн', load: 85, tasks: 12 },
  { name: 'Вт', load: 92, tasks: 14 },
  { name: 'Ср', load: 78, tasks: 11 },
  { name: 'Чт', load: 95, tasks: 16 },
  { name: 'Пт', load: 88, tasks: 13 },
  { name: 'Сб', load: 75, tasks: 10 },
  { name: 'Вс', load: 60, tasks: 8 }
])

// Команда
const teamMembers = ref([
  { id: 1, name: 'Анна Петрова', role: 'Старший клинер', initials: 'АП', status: 'working', rating: 4.9 },
  { id: 2, name: 'Мария Сидорова', role: 'Клинер', initials: 'МС', status: 'available', rating: 4.7 },
  { id: 3, name: 'Елена Козлова', role: 'Клинер', initials: 'ЕК', status: 'working', rating: 4.8 },
  { id: 4, name: 'Ольга Иванова', role: 'Бригадир', initials: 'ОИ', status: 'break', rating: 4.9 },
  { id: 5, name: 'Татьяна Смирнова', role: 'Клинер', initials: 'ТС', status: 'available', rating: 4.6 }
])

// Проблемные задачи
const problemTasks = ref([
  {
    id: 1,
    title: 'Опоздание клинера',
    description: 'Анна Петрова опоздала на 15 минут на объект по ул. Ленина, 45',
    time: new Date().toISOString(),
    type: 'delay'
  },
  {
    id: 2,
    title: 'Низкая оценка AI',
    description: 'Фото "после" не прошли проверку качества (AI-скор: 65)',
    time: new Date(Date.now() - 3600000).toISOString(),
    type: 'quality'
  }
])

// Активные аукционы
const activeAuctions = ref([
  {
    id: 1,
    address: 'ул. Пушкина, 23, кв. 45',
    date: '2024-08-25',
    time: '14:00',
    currentBid: 2800,
    timeLeft: '2ч 15мин'
  },
  {
    id: 2,
    address: 'пр. Мира, 156, кв. 78',
    date: '2024-08-26',
    time: '10:00',
    currentBid: 3200,
    timeLeft: '1ч 45мин'
  }
])

// Цветовая схема для загрузки
const getLoadColor = (load) => {
  if (load >= 90) return 'bg-red-500'
  if (load >= 70) return 'bg-yellow-500'
  return 'bg-green-500'
}

// Статусы сотрудников
const getStatusColor = (status) => {
  const colors = {
    working: 'bg-green-500',
    available: 'bg-blue-500',
    break: 'bg-yellow-500',
    offline: 'bg-gray-500'
  }
  return colors[status] || colors.offline
}

const getStatusText = (status) => {
  const texts = {
    working: 'Работает',
    available: 'Свободен',
    break: 'Перерыв',
    offline: 'Не в сети'
  }
  return texts[status] || 'Неизвестно'
}

// Форматирование времени/дат (локальное)
const formatTime = (time) => {
  return new Date(time).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'short'
  })
}

// Действия
const resolveIssue = (issue) => {
  const index = problemTasks.value.findIndex(i => i.id === issue.id)
  if (index !== -1) {
    problemTasks.value.splice(index, 1)
  }
  alert(`Проблема "${issue.title}" помечена как решённая`)
}

const viewIssueDetails = (issue) => {
  alert(`Подробности: ${issue.description}`)
}

const makeBid = (auction) => {
  alert(`Участие в аукционе для ${auction.address}. Текущая ставка: ${auction.currentBid}₽`)
}
</script>
