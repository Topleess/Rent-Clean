<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <!-- Боковое меню -->
    <aside class="w-64 bg-white dark:bg-gray-800 shadow-lg fixed h-full overflow-y-auto">
      <div class="p-6">
        <!-- Логотип -->
        <NuxtLink to="/" class="flex items-center space-x-3 mb-8">
          <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-lg">CM</span>
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-900 dark:text-white">CleanMarket</h1>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ roleTitle }}</p>
          </div>
        </NuxtLink>

        <!-- Информация о пользователе -->
        <div class="mb-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span class="text-white font-semibold text-sm">{{ userInitials }}</span>
            </div>
            <div>
              <p class="font-semibold text-gray-900 dark:text-white text-sm">{{ authStore.userDisplayName }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">{{ authStore.user?.email }}</p>
            </div>
          </div>
        </div>

        <!-- Навигация -->
        <nav class="space-y-2">
          <template v-for="item in navigationItems" :key="item.name">
            <NuxtLink
              :to="item.href"
              class="flex items-center space-x-3 px-4 py-3 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              :class="{ 
                'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300': $route.path === item.href 
              }"
            >
              <component :is="item.icon" class="w-5 h-5" />
              <span>{{ item.name }}</span>
            </NuxtLink>
          </template>
        </nav>

        <!-- Быстрое переключение ролей (для демо) -->
        <div class="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p class="text-xs text-gray-500 dark:text-gray-400 mb-2 px-4">Быстрое переключение ролей:</p>
          <div class="grid grid-cols-2 gap-2 px-4 mb-4">
            <button
              @click="switchRole('host')"
              :class="authStore.role === 'host' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'"
              class="text-xs py-2 px-3 rounded transition-colors"
            >
              Host
            </button>
            <button
              @click="switchRole('cleaner')"
              :class="authStore.role === 'cleaner' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'"
              class="text-xs py-2 px-3 rounded transition-colors"
            >
              Cleaner
            </button>
            <button
              @click="switchRole('company')"
              :class="authStore.role === 'company' ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'"
              class="text-xs py-2 px-3 rounded transition-colors"
            >
              Company
            </button>
            <button
              @click="switchRole('admin')"
              :class="authStore.role === 'admin' ? 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'"
              class="text-xs py-2 px-3 rounded transition-colors"
            >
              Admin
            </button>
          </div>
        </div>

        <!-- Кнопка выхода -->
        <div class="pb-4 border-t border-gray-200 dark:border-gray-700 pt-4">
          <button
            @click="logout"
            class="flex items-center space-x-3 px-4 py-3 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full"
          >
            <ArrowLeftOnRectangleIcon class="w-5 h-5" />
            <span>Выйти</span>
          </button>
        </div>
      </div>
    </aside>

    <!-- Основной контент -->
    <main class="ml-64 flex-1">
      <!-- Верхняя панель -->
      <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ pageTitle }}</h1>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ pageSubtitle }}</p>
          </div>
          
          <div class="flex items-center space-x-4">
            <!-- Уведомления -->
            <div class="relative">
              <button 
                @click="showNotifications = !showNotifications"
                class="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 relative"
              >
                <BellIcon class="w-6 h-6" />
                <span 
                  v-if="unreadCount > 0" 
                  class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center"
                >
                  {{ unreadCount }}
                </span>
              </button>
              
              <!-- Выпадающий список уведомлений -->
              <div 
                v-if="showNotifications"
                class="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50"
              >
                <div class="p-4 border-b border-gray-200 dark:border-gray-700">
                  <h3 class="font-semibold text-gray-900 dark:text-white">Уведомления</h3>
                </div>
                <div class="max-h-80 overflow-y-auto">
                  <div 
                    v-for="notification in notifications" 
                    :key="notification.id"
                    class="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                    :class="{ 'bg-blue-50 dark:bg-blue-900/20': !notification.read }"
                  >
                    <p class="text-sm font-medium text-gray-900 dark:text-white">{{ notification.title }}</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ notification.message }}</p>
                    <p class="text-xs text-gray-400 dark:text-gray-500 mt-2">{{ formatTime(notification.time) }}</p>
                  </div>
                  <div v-if="notifications.length === 0" class="p-4 text-center text-gray-500 dark:text-gray-400">
                    Нет новых уведомлений
                  </div>
                </div>
              </div>
            </div>

            <!-- Переключатель темы -->
            <button
              @click="toggleDarkMode"
              class="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <SunIcon v-if="isDark" class="w-6 h-6" />
              <MoonIcon v-else class="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <!-- Содержимое страницы -->
      <div class="p-6">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { 
  BellIcon,
  SunIcon,
  MoonIcon,
  ArrowLeftOnRectangleIcon,
  HomeIcon,
  CalendarIcon,
  ClipboardDocumentListIcon,
  UsersIcon,
  CogIcon,
  ChartBarIcon,
  MagnifyingGlassIcon,
  CreditCardIcon,
  BuildingOfficeIcon,
  UserIcon
} from '@heroicons/vue/24/outline'
// Убираем тяжелые импорты date-fns

const authStore = useAuthStore()
const appStore = useAppStore()
const { $router } = useNuxtApp()

const showNotifications = ref(false)
const isDark = ref(false)

// Инициалы пользователя
const userInitials = computed(() => {
  const name = authStore.userDisplayName
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
})

// Заголовок роли
const roleTitle = computed(() => {
  const titles = {
    host: 'Владелец',
    cleaner: 'Клинер',
    company: 'Компания',
    admin: 'Администратор'
  }
  return titles[authStore.role] || 'Пользователь'
})

// Навигационные элементы в зависимости от роли
const navigationItems = computed(() => {
  const items = {
    host: [
      { name: 'Дашборд', href: '/host/dashboard', icon: HomeIcon },
      { name: 'Объекты', href: '/host/properties', icon: BuildingOfficeIcon },
      { name: 'Календарь', href: '/host/calendar', icon: CalendarIcon },
      { name: 'Уборки', href: '/host/jobs', icon: ClipboardDocumentListIcon },
      { name: 'Клинеры', href: '/host/cleaners', icon: MagnifyingGlassIcon },
      { name: 'Контракты', href: '/host/contracts', icon: UsersIcon },
      { name: 'Биллинг', href: '/host/billing', icon: CreditCardIcon },
      { name: 'Настройки', href: '/host/settings', icon: CogIcon }
    ],
    cleaner: [
      { name: 'Сегодня', href: '/cleaner/dashboard', icon: HomeIcon },
      { name: 'Поиск заказов', href: '/cleaner/jobs', icon: MagnifyingGlassIcon },
      { name: 'Мои задачи', href: '/cleaner/tasks', icon: ClipboardDocumentListIcon },
      { name: 'Кошелёк', href: '/cleaner/wallet', icon: CreditCardIcon },
      { name: 'Обучение', href: '/cleaner/training', icon: ChartBarIcon },
      { name: 'Профиль', href: '/cleaner/profile', icon: UserIcon }
    ],
    company: [
      { name: 'Дашборд', href: '/company/dashboard', icon: HomeIcon },
      { name: 'Задачи', href: '/company/tasks', icon: ClipboardDocumentListIcon },
      { name: 'Аукцион', href: '/company/marketplace', icon: MagnifyingGlassIcon },
      { name: 'Команда', href: '/company/team', icon: UsersIcon },
      { name: 'Качество', href: '/company/quality', icon: ChartBarIcon },
      { name: 'Финансы', href: '/company/finances', icon: CreditCardIcon },
      { name: 'Настройки', href: '/company/settings', icon: CogIcon }
    ],
    admin: [
      { name: 'Дашборд', href: '/admin/dashboard', icon: HomeIcon },
      { name: 'Пользователи', href: '/admin/users', icon: UsersIcon },
      { name: 'Объекты', href: '/admin/properties', icon: BuildingOfficeIcon },
      { name: 'Задачи', href: '/admin/tasks', icon: ClipboardDocumentListIcon },
      { name: 'Финансы', href: '/admin/finances', icon: CreditCardIcon },
      { name: 'Аналитика', href: '/admin/analytics', icon: ChartBarIcon },
      { name: 'AI', href: '/admin/ai', icon: CogIcon },
      { name: 'Настройки', href: '/admin/settings', icon: CogIcon }
    ]
  }
  return items[authStore.role] || []
})

// Заголовки страниц
const pageTitle = computed(() => {
  const route = useRoute()
  const titles = {
    dashboard: 'Дашборд',
    properties: 'Объекты',
    calendar: 'Календарь',
    jobs: 'Уборки',
    cleaners: 'Поиск клинеров',
    contracts: 'Контракты',
    billing: 'Биллинг',
    settings: 'Настройки',
    tasks: 'Задачи',
    wallet: 'Кошелёк',
    training: 'Обучение',
    profile: 'Профиль',
    marketplace: 'Аукцион',
    team: 'Команда',
    quality: 'Контроль качества',
    finances: 'Финансы',
    users: 'Пользователи',
    analytics: 'Аналитика',
    ai: 'AI и машинное обучение'
  }
  const pathParts = route.path.split('/')
  const page = pathParts[pathParts.length - 1]
  return titles[page] || 'Страница'
})

const pageSubtitle = computed(() => {
  const route = useRoute()
  const subtitles = {
    dashboard: 'Обзор вашей активности',
    properties: 'Управление объектами недвижимости',
    calendar: 'Календарь бронирований и уборок',
    jobs: 'Управление заказами на уборку',
    cleaners: 'Поиск и найм клинеров',
    contracts: 'Управление договорами',
    billing: 'Счета и платежи',
    settings: 'Настройки аккаунта'
  }
  const pathParts = route.path.split('/')
  const page = pathParts[pathParts.length - 1]
  return subtitles[page] || ''
})

// Уведомления
const notifications = computed(() => appStore.notifications.slice(0, 10))
const unreadCount = computed(() => appStore.unreadNotifications.length)

const formatTime = (time) => {
  return new Date(time).toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  // Здесь можно добавить логику переключения темной темы
}

const switchRole = (role) => {
  authStore.setRole(role)
  $router.push(`/${role}/dashboard`)
}

const logout = () => {
  authStore.logout()
  $router.push('/')
}

onMounted(() => {
  // Закрытие уведомлений при клике вне области
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.relative')) {
      showNotifications.value = false
    }
  })
})
</script>
