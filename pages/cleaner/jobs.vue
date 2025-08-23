<template>
  <div class="space-y-6">
    <!-- Переключатель вида -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Поиск заказов</h1>
        <p class="text-gray-600 dark:text-gray-400">Найдите подходящие заказы в вашем районе</p>
      </div>
      <div class="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
        <button
          @click="viewMode = 'list'"
          class="px-4 py-2 text-sm font-medium rounded-md transition-colors"
          :class="viewMode === 'list' 
            ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' 
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'"
        >
          Список
        </button>
        <button
          @click="viewMode = 'map'"
          class="px-4 py-2 text-sm font-medium rounded-md transition-colors"
          :class="viewMode === 'map' 
            ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' 
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'"
        >
          Карта
        </button>
      </div>
    </div>

    <!-- Фильтры -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Радиус</label>
          <select
            v-model="filters.radius"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Любое расстояние</option>
            <option value="5">До 5 км</option>
            <option value="10">До 10 км</option>
            <option value="15">До 15 км</option>
            <option value="20">До 20 км</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Дата</label>
          <input
            v-model="filters.date"
            type="date"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Мин. оплата</label>
          <input
            v-model="filters.minPrice"
            type="number"
            placeholder="0"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Тип объекта</label>
          <select
            v-model="filters.propertyType"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Любой тип</option>
            <option value="Студия">Студия</option>
            <option value="1-комнатная">1-комнатная</option>
            <option value="2-комнатная">2-комнатная</option>
            <option value="3-комнатная">3-комнатная</option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            @click="clearFilters"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Очистить
          </button>
        </div>
      </div>
    </div>

    <!-- Список заказов -->
    <div v-if="viewMode === 'list'" class="space-y-4">
      <div 
        v-for="job in filteredJobs" 
        :key="job.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-start justify-between mb-3">
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ job.propertyAddress }}
                </h3>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ getPropertyTypeByAddress(job.propertyAddress) }}
                </p>
              </div>
              <div class="text-right">
                <p class="text-2xl font-bold text-green-600 dark:text-green-400">{{ job.price }}₽</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ job.duration }} мин</p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div class="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <CalendarIcon class="h-4 w-4 mr-2" />
                {{ formatDate(job.date) }}
              </div>
              <div class="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <ClockIcon class="h-4 w-4 mr-2" />
                {{ job.timeWindow.start }} - {{ job.timeWindow.end }}
              </div>
              <div class="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <MapPinIcon class="h-4 w-4 mr-2" />
                {{ calculateDistance(job) }} км от вас
              </div>
            </div>

            <!-- Требования -->
            <div class="mb-4">
              <h4 class="text-sm font-medium text-gray-900 dark:text-white mb-2">Требования:</h4>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                  Стандартная уборка
                </span>
                <span v-if="Math.random() > 0.5" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                  Смена белья
                </span>
                <span v-if="Math.random() > 0.7" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300">
                  Глубокая уборка санузла
                </span>
              </div>
            </div>

            <!-- Действия -->
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <button
                  @click="viewJobDetails(job)"
                  class="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Подробнее
                </button>
                <button
                  @click="navigateToJob(job)"
                  class="text-sm text-gray-600 hover:text-gray-700 font-medium"
                >
                  Маршрут
                </button>
              </div>
              <button
                @click="takeJob(job)"
                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Взять заказ
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Пустое состояние -->
      <div v-if="filteredJobs.length === 0" class="text-center py-12">
        <MagnifyingGlassIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">Заказы не найдены</h3>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Попробуйте изменить фильтры поиска или проверьте позже
        </p>
      </div>
    </div>

    <!-- Вид карты -->
    <div v-if="viewMode === 'map'" class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
      <div class="text-center">
        <MapIcon class="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">Карта заказов</h3>
        <p class="text-gray-500 dark:text-gray-400">
          Здесь будет отображаться интерактивная карта с доступными заказами
        </p>
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            v-for="job in filteredJobs.slice(0, 6)" 
            :key="job.id"
            class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
          >
            <h4 class="font-medium text-gray-900 dark:text-white">{{ job.propertyAddress }}</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {{ formatDate(job.date) }} в {{ job.timeWindow.start }}
            </p>
            <div class="flex items-center justify-between mt-3">
              <span class="text-lg font-semibold text-green-600 dark:text-green-400">{{ job.price }}₽</span>
              <button
                @click="takeJob(job)"
                class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Взять
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно деталей заказа -->
    <div
      v-if="selectedJob"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center"
      @click.self="selectedJob = null"
    >
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
            Детали заказа
          </h3>
          <button
            @click="selectedJob = null"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <XMarkIcon class="h-6 w-6" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Адрес</h4>
            <p class="text-gray-600 dark:text-gray-400">{{ selectedJob.propertyAddress }}</p>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white mb-2">Дата и время</h4>
              <p class="text-gray-600 dark:text-gray-400">
                {{ formatDate(selectedJob.date) }}<br>
                {{ selectedJob.timeWindow.start }} - {{ selectedJob.timeWindow.end }}
              </p>
            </div>
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white mb-2">Оплата</h4>
              <p class="text-2xl font-bold text-green-600 dark:text-green-400">{{ selectedJob.price }}₽</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">{{ selectedJob.duration }} минут</p>
            </div>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Тип объекта</h4>
            <p class="text-gray-600 dark:text-gray-400">{{ getPropertyTypeByAddress(selectedJob.propertyAddress) }}</p>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Особые требования</h4>
            <div class="space-y-2">
              <div class="flex items-center">
                <CheckIcon class="h-5 w-5 text-green-500 mr-2" />
                <span class="text-gray-600 dark:text-gray-400">Стандартная уборка всех помещений</span>
              </div>
              <div class="flex items-center">
                <CheckIcon class="h-5 w-5 text-green-500 mr-2" />
                <span class="text-gray-600 dark:text-gray-400">Фотоотчёт до и после уборки</span>
              </div>
              <div v-if="Math.random() > 0.5" class="flex items-center">
                <CheckIcon class="h-5 w-5 text-green-500 mr-2" />
                <span class="text-gray-600 dark:text-gray-400">Смена постельного белья</span>
              </div>
            </div>
          </div>

          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Доступ к объекту</h4>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              Коды доступа будут предоставлены после принятия заказа
            </p>
          </div>
        </div>

        <div class="mt-6 flex space-x-3">
          <button
            @click="takeJob(selectedJob)"
            class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md text-sm font-medium transition-colors"
          >
            Взять заказ
          </button>
          <button
            @click="selectedJob = null"
            class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 px-4 rounded-md text-sm font-medium transition-colors"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  MagnifyingGlassIcon,
  MapIcon,
  XMarkIcon,
  CheckIcon
} from '@heroicons/vue/24/outline'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const appStore = useAppStore()

// Режим просмотра
const viewMode = ref('list')

// Фильтры
const filters = ref({
  radius: '',
  date: '',
  minPrice: '',
  propertyType: ''
})

// Выбранный заказ для детального просмотра
const selectedJob = ref(null)

// Доступные заказы
const availableJobs = computed(() => {
  return appStore.cleaningJobs.filter(job => 
    !job.cleaner && 
    !job.company && 
    job.status === 'scheduled'
  )
})

// Отфильтрованные заказы
const filteredJobs = computed(() => {
  let jobs = availableJobs.value

  if (filters.value.date) {
    jobs = jobs.filter(job => job.date === filters.value.date)
  }

  if (filters.value.minPrice) {
    jobs = jobs.filter(job => job.price >= parseInt(filters.value.minPrice))
  }

  if (filters.value.propertyType) {
    jobs = jobs.filter(job => 
      getPropertyTypeByAddress(job.propertyAddress).includes(filters.value.propertyType)
    )
  }

  if (filters.value.radius) {
    jobs = jobs.filter(job => calculateDistance(job) <= parseInt(filters.value.radius))
  }

  return jobs
})

// Форматирование даты
const formatDate = (dateString) => {
  return format(new Date(dateString), 'dd MMM, yyyy', { locale: ru })
}

// Получение типа объекта по адресу (симуляция)
const getPropertyTypeByAddress = (address) => {
  const types = ['Студия', '1-комнатная', '2-комнатная', '3-комнатная']
  return types[Math.floor(Math.random() * types.length)]
}

// Расчёт расстояния (симуляция)
const calculateDistance = (job) => {
  return Math.floor(Math.random() * 20) + 1
}

// Очистка фильтров
const clearFilters = () => {
  filters.value = {
    radius: '',
    date: '',
    minPrice: '',
    propertyType: ''
  }
}

// Просмотр деталей заказа
const viewJobDetails = (job) => {
  selectedJob.value = job
}

// Навигация к заказу
const navigateToJob = (job) => {
  alert(`Построение маршрута к ${job.propertyAddress}`)
}

// Взятие заказа
const takeJob = (job) => {
  // Назначаем клинера на задачу
  appStore.updateJob(job.id, {
    cleaner: { id: 1, name: 'Мария Иванова', rating: 4.9 }
  })
  
  // Закрываем модальное окно если открыто
  if (selectedJob.value) {
    selectedJob.value = null
  }
  
  alert(`Заказ успешно взят! Адрес: ${job.propertyAddress}`)
}
</script>
