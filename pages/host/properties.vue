<template>
  <div class="space-y-6">
    <!-- Заголовок и кнопка добавления -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Объекты</h1>
        <p class="text-gray-600 dark:text-gray-400">Управление вашими объектами недвижимости</p>
      </div>
      <NuxtLink
        to="/host/properties/add"
        class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <PlusIcon class="h-5 w-5 mr-2" />
        Добавить объект
      </NuxtLink>
    </div>

    <!-- Фильтры и поиск -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Поиск</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Адрес, тип..."
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Тип</label>
          <select
            v-model="filterType"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Все типы</option>
            <option value="Студия">Студия</option>
            <option value="1-комнатная">1-комнатная</option>
            <option value="2-комнатная">2-комнатная</option>
            <option value="3-комнатная">3-комнатная</option>
            <option value="Дом">Дом</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Статус</label>
          <select
            v-model="filterStatus"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Все статусы</option>
            <option value="occupied">Занято</option>
            <option value="cleaning_scheduled">Уборка назначена</option>
            <option value="available">Свободно</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Инвентарь</label>
          <select
            v-model="filterInventory"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Любое состояние</option>
            <option value="good">В порядке</option>
            <option value="low">Заканчивается</option>
            <option value="empty">Пусто</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Список объектов -->
    <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <div
        v-for="property in filteredProperties"
        :key="property.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow"
      >
        <!-- Изображение объекта -->
        <div class="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
          <div class="text-center text-white">
            <BuildingOfficeIcon class="h-12 w-12 mx-auto mb-2" />
            <p class="text-sm">Фото будет добавлено</p>
          </div>
        </div>

        <!-- Информация об объекте -->
        <div class="p-6">
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {{ property.address }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ property.type }} • {{ property.area }} м² • {{ property.floor }} этаж
              </p>
            </div>
            <div class="flex items-center ml-2">
              <StarIcon class="h-4 w-4 text-yellow-400 mr-1" />
              <span class="text-sm font-medium text-gray-900 dark:text-white">{{ property.rating }}</span>
            </div>
          </div>

          <!-- Статусы -->
          <div class="flex flex-wrap gap-2 mb-4">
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
              {{ getInventoryStatusText(property.inventoryStatus) }}
            </span>
          </div>

          <!-- Ближайшие события -->
          <div class="mb-4">
            <div v-if="property.nextCheckout" class="text-sm text-gray-600 dark:text-gray-400">
              <div class="flex items-center mb-1">
                <ClockIcon class="h-4 w-4 mr-1" />
                Выезд: {{ formatDateTime(property.nextCheckout) }}
              </div>
              <div class="flex items-center">
                <ClockIcon class="h-4 w-4 mr-1" />
                Заезд: {{ formatDateTime(property.nextCheckin) }}
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              Нет запланированных бронирований
            </div>
          </div>

          <!-- Действия -->
          <div class="flex space-x-2">
            <NuxtLink
              :to="`/host/properties/${property.id}`"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-md text-sm font-medium transition-colors"
            >
              Подробнее
            </NuxtLink>
            <button
              @click="scheduleCleaningModal = property"
              class="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
            >
              Уборка
            </button>
            <button
              @click="editProperty(property)"
              class="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
            >
              <PencilIcon class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Пустое состояние -->
    <div v-if="filteredProperties.length === 0" class="text-center py-12">
      <BuildingOfficeIcon class="mx-auto h-12 w-12 text-gray-400" />
      <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">Нет объектов</h3>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {{ searchQuery || filterType || filterStatus || filterInventory 
           ? 'Не найдено объектов по заданным критериям' 
           : 'Начните с добавления первого объекта недвижимости' }}
      </p>
      <div v-if="!searchQuery && !filterType && !filterStatus && !filterInventory" class="mt-6">
        <NuxtLink
          to="/host/properties/add"
          class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon class="h-5 w-5 mr-2" />
          Добавить первый объект
        </NuxtLink>
      </div>
    </div>

    <!-- Модальное окно планирования уборки -->
    <div
      v-if="scheduleCleaningModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center"
      @click.self="scheduleCleaningModal = null"
    >
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
        <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Запланировать уборку
        </h3>
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {{ scheduleCleaningModal.address }}
        </p>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Дата
            </label>
            <input
              v-model="cleaningDate"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Время начала
            </label>
            <input
              v-model="cleaningStartTime"
              type="time"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Время окончания
            </label>
            <input
              v-model="cleaningEndTime"
              type="time"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div class="mt-6 flex space-x-3">
          <button
            @click="scheduleCleaning"
            class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
          >
            Запланировать
          </button>
          <button
            @click="scheduleCleaningModal = null"
            class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-md text-sm font-medium transition-colors"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  PlusIcon,
  BuildingOfficeIcon,
  StarIcon,
  ClockIcon,
  PencilIcon
} from '@heroicons/vue/24/outline'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const appStore = useAppStore()

// Фильтры
const searchQuery = ref('')
const filterType = ref('')
const filterStatus = ref('')
const filterInventory = ref('')

// Модальное окно планирования уборки
const scheduleCleaningModal = ref(null)
const cleaningDate = ref('')
const cleaningStartTime = ref('')
const cleaningEndTime = ref('')

// Отфильтрованные объекты
const filteredProperties = computed(() => {
  let properties = appStore.properties

  if (searchQuery.value) {
    properties = properties.filter(p => 
      p.address.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.type.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  if (filterType.value) {
    properties = properties.filter(p => p.type === filterType.value)
  }

  if (filterStatus.value) {
    properties = properties.filter(p => p.status === filterStatus.value)
  }

  if (filterInventory.value) {
    properties = properties.filter(p => p.inventoryStatus === filterInventory.value)
  }

  return properties
})

// Форматирование даты и времени
const formatDateTime = (dateString) => {
  return format(new Date(dateString), 'dd MMM, HH:mm', { locale: ru })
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

// Редактирование объекта
const editProperty = (property) => {
  // Здесь можно добавить логику редактирования
  console.log('Редактирование объекта:', property)
}

// Планирование уборки
const scheduleCleaning = () => {
  if (!cleaningDate.value || !cleaningStartTime.value || !cleaningEndTime.value) {
    alert('Заполните все поля')
    return
  }

  const newJob = {
    propertyId: scheduleCleaningModal.value.id,
    propertyAddress: scheduleCleaningModal.value.address,
    date: cleaningDate.value,
    timeWindow: { 
      start: cleaningStartTime.value, 
      end: cleaningEndTime.value 
    },
    status: 'scheduled',
    cleaner: null,
    company: null,
    price: 2500, // Базовая цена
    duration: calculateDuration(cleaningStartTime.value, cleaningEndTime.value),
    aiScore: null,
    checklist: [],
    photos: { before: [], after: [] },
    issues: []
  }

  appStore.addCleaningJob(newJob)
  
  // Обновляем статус объекта
  appStore.updateProperty(scheduleCleaningModal.value.id, {
    status: 'cleaning_scheduled'
  })

  // Закрываем модальное окно и очищаем поля
  scheduleCleaningModal.value = null
  cleaningDate.value = ''
  cleaningStartTime.value = ''
  cleaningEndTime.value = ''
}

const calculateDuration = (startTime, endTime) => {
  const start = new Date(`2000-01-01T${startTime}`)
  const end = new Date(`2000-01-01T${endTime}`)
  return Math.round((end - start) / (1000 * 60)) // в минутах
}
</script>
