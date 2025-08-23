<template>
  <div class="space-y-6">
    <!-- Заголовок и фильтры -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Уборки</h1>
        <p class="text-gray-600 dark:text-gray-400">Управление заказами на уборку ваших объектов</p>
      </div>
      <div class="flex space-x-3">
        <select
          v-model="statusFilter"
          class="input"
        >
          <option value="">Все статусы</option>
          <option value="scheduled">Запланировано</option>
          <option value="in_progress">В процессе</option>
          <option value="completed">Завершено</option>
          <option value="disputed">Спор</option>
        </select>
        <input
          v-model="dateFilter"
          type="date"
          class="input"
        />
      </div>
    </div>

    <!-- Список уборок -->
    <div class="space-y-4">
      <div 
        v-for="job in filteredJobs" 
        :key="job.id"
        class="card p-6"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ job.propertyAddress }}
              </h3>
              <Badge :variant="getStatusVariant(job.status)">
                {{ getStatusText(job.status) }}
              </Badge>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Дата и время</p>
                <p class="text-sm text-gray-900 dark:text-white">
                  {{ formatDate(job.date) }}<br>
                  {{ job.timeWindow.start }} - {{ job.timeWindow.end }}
                </p>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Исполнитель</p>
                <p class="text-sm text-gray-900 dark:text-white">
                  {{ job.cleaner?.name || job.company?.name || 'Не назначен' }}
                </p>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Стоимость</p>
                <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ job.price }}₽</p>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">AI-оценка</p>
                <p class="text-sm text-gray-900 dark:text-white">
                  {{ job.aiScore ? `${job.aiScore}/100` : 'Ожидается' }}
                </p>
              </div>
            </div>

            <!-- Прогресс выполнения -->
            <div v-if="job.status === 'in_progress'" class="mb-4">
              <div class="flex justify-between text-sm mb-1">
                <span class="font-medium text-gray-700 dark:text-gray-300">Прогресс выполнения</span>
                <span class="text-gray-500 dark:text-gray-400">{{ getJobProgress(job) }}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  class="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  :style="{ width: `${getJobProgress(job)}%` }"
                ></div>
              </div>
            </div>

            <!-- Действия -->
            <div class="flex items-center space-x-4">
              <Button
                size="sm"
                @click="viewJobDetails(job)"
              >
                Подробнее
              </Button>
              <Button
                v-if="job.status === 'completed' && job.aiScore && job.aiScore < 80"
                size="sm"
                variant="warning"
                @click="requestRetry(job)"
              >
                Запросить переделку
              </Button>
              <Button
                v-if="job.status === 'completed'"
                size="sm"
                variant="success"
                @click="approveJob(job)"
              >
                Принять работу
              </Button>
              <Button
                v-if="job.status === 'scheduled' && !job.cleaner && !job.company"
                size="sm"
                variant="ghost"
                @click="findCleaner(job)"
              >
                Найти клинера
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Пустое состояние -->
    <div v-if="filteredJobs.length === 0" class="text-center py-12">
      <ClipboardDocumentListIcon class="mx-auto h-12 w-12 text-gray-400" />
      <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">Нет заказов</h3>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {{ statusFilter || dateFilter 
           ? 'Не найдено заказов по заданным критериям' 
           : 'У вас пока нет заказов на уборку' }}
      </p>
    </div>

    <!-- Модальное окно деталей заказа -->
    <Modal
      v-model="showJobDetails"
      :title="`Детали заказа #${selectedJob?.id}`"
      size="lg"
    >
      <div v-if="selectedJob" class="space-y-6">
        <!-- Основная информация -->
        <div class="grid grid-cols-2 gap-6">
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Объект</h4>
            <p class="text-gray-600 dark:text-gray-400">{{ selectedJob.propertyAddress }}</p>
          </div>
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Дата и время</h4>
            <p class="text-gray-600 dark:text-gray-400">
              {{ formatDate(selectedJob.date) }} с {{ selectedJob.timeWindow.start }} до {{ selectedJob.timeWindow.end }}
            </p>
          </div>
        </div>

        <!-- Чек-лист -->
        <div v-if="selectedJob.checklist.length > 0">
          <h4 class="font-medium text-gray-900 dark:text-white mb-3">Чек-лист выполнения</h4>
          <div class="space-y-2">
            <div 
              v-for="item in selectedJob.checklist" 
              :key="item.id"
              class="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <CheckCircleIcon 
                v-if="item.completed" 
                class="h-5 w-5 text-green-500 mr-3" 
              />
              <ClockIcon 
                v-else 
                class="h-5 w-5 text-gray-400 mr-3" 
              />
              <div class="flex-1">
                <p class="font-medium text-gray-900 dark:text-white">{{ item.room }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ item.task }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Фотогалерея -->
        <div v-if="selectedJob.photos.before.length > 0 || selectedJob.photos.after.length > 0">
          <h4 class="font-medium text-gray-900 dark:text-white mb-3">Фотоотчёт</h4>
          <div class="grid grid-cols-2 gap-6">
            <div v-if="selectedJob.photos.before.length > 0">
              <h5 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">До уборки</h5>
              <div class="grid grid-cols-2 gap-2">
                <div 
                  v-for="(photo, index) in selectedJob.photos.before.slice(0, 4)" 
                  :key="index"
                  class="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center"
                >
                  <CameraIcon class="h-8 w-8 text-gray-400" />
                </div>
              </div>
            </div>
            <div v-if="selectedJob.photos.after.length > 0">
              <h5 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">После уборки</h5>
              <div class="grid grid-cols-2 gap-2">
                <div 
                  v-for="(photo, index) in selectedJob.photos.after.slice(0, 4)" 
                  :key="index"
                  class="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center"
                >
                  <CameraIcon class="h-8 w-8 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- AI-оценка -->
        <div v-if="selectedJob.aiScore">
          <h4 class="font-medium text-gray-900 dark:text-white mb-3">AI-оценка качества</h4>
          <div class="flex items-center">
            <div class="flex-1">
              <div class="flex justify-between text-sm mb-1">
                <span class="font-medium text-gray-700 dark:text-gray-300">Общая оценка</span>
                <span class="text-gray-900 dark:text-white font-semibold">{{ selectedJob.aiScore }}/100</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div 
                  class="h-3 rounded-full transition-all duration-300"
                  :class="selectedJob.aiScore >= 80 ? 'bg-green-500' : selectedJob.aiScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'"
                  :style="{ width: `${selectedJob.aiScore}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <template #footer="{ close }">
        <Button variant="ghost" @click="close">
          Закрыть
        </Button>
        <Button 
          v-if="selectedJob?.status === 'completed'"
          variant="success" 
          @click="approveJob(selectedJob); close()"
        >
          Принять работу
        </Button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  ClockIcon,
  CameraIcon
} from '@heroicons/vue/24/outline'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const appStore = useAppStore()

// Фильтры
const statusFilter = ref('')
const dateFilter = ref('')

// Модальное окно
const showJobDetails = ref(false)
const selectedJob = ref(null)

// Отфильтрованные заказы
const filteredJobs = computed(() => {
  let jobs = appStore.cleaningJobs

  if (statusFilter.value) {
    jobs = jobs.filter(job => job.status === statusFilter.value)
  }

  if (dateFilter.value) {
    jobs = jobs.filter(job => job.date === dateFilter.value)
  }

  return jobs
})

// Форматирование даты
const formatDate = (dateString) => {
  return format(new Date(dateString), 'dd MMM, yyyy', { locale: ru })
}

// Статусы
const getStatusVariant = (status) => {
  const variants = {
    scheduled: 'primary',
    in_progress: 'warning',
    completed: 'success',
    disputed: 'danger'
  }
  return variants[status] || 'default'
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

// Прогресс выполнения
const getJobProgress = (job) => {
  if (!job.checklist.length) return 0
  const completed = job.checklist.filter(item => item.completed).length
  return Math.round((completed / job.checklist.length) * 100)
}

// Действия
const viewJobDetails = (job) => {
  selectedJob.value = job
  showJobDetails.value = true
}

const requestRetry = (job) => {
  alert(`Запрос на переделку отправлен для заказа #${job.id}`)
}

const approveJob = (job) => {
  appStore.updateJob(job.id, { status: 'approved' })
  alert(`Работа по заказу #${job.id} принята`)
}

const findCleaner = (job) => {
  alert(`Поиск клинера для заказа #${job.id}`)
}
</script>
