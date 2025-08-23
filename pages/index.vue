<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
    <!-- Заголовок приложения -->
    <div class="pt-12 pb-8 text-center">
      <h1 class="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
        Clean<span class="text-blue-600">Market</span>
      </h1>
      <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4">
        Маркетплейс уборок для краткосрочной аренды
      </p>
      <p class="text-lg text-gray-500 dark:text-gray-400 mt-2 max-w-4xl mx-auto px-4">
        Автоматизируем планирование уборок, обеспечиваем прозрачность качества и упрощаем финансовые расчёты
      </p>
    </div>

    <!-- Выбор роли -->
    <div class="max-w-6xl mx-auto px-4 pb-16">
      <h2 class="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
        Выберите вашу роль
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Host -->
        <div 
          @click="selectRole('host')"
          class="group cursor-pointer bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 p-8 border-2 border-transparent hover:border-blue-500"
        >
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
              <HomeIcon class="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-3">Host</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              Владелец квартиры или управляющий
            </p>
            <ul class="text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <li>• Управление объектами</li>
              <li>• Контроль календаря</li>
              <li>• Мониторинг уборок</li>
              <li>• Поиск клинеров</li>
            </ul>
          </div>
        </div>

        <!-- Cleaner -->
        <div 
          @click="selectRole('cleaner')"
          class="group cursor-pointer bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 p-8 border-2 border-transparent hover:border-green-500"
        >
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center group-hover:bg-green-200 dark:group-hover:bg-green-800 transition-colors">
              <UserIcon class="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-3">Cleaner</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              Индивидуальный исполнитель
            </p>
            <ul class="text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <li>• Поиск заказов</li>
              <li>• Выполнение уборок</li>
              <li>• Фотоотчёты</li>
              <li>• Получение выплат</li>
            </ul>
          </div>
        </div>

        <!-- Company -->
        <div 
          @click="selectRole('company')"
          class="group cursor-pointer bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 p-8 border-2 border-transparent hover:border-purple-500"
        >
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors">
              <BuildingOfficeIcon class="w-10 h-10 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-3">Company</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              Клининговая компания
            </p>
            <ul class="text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <li>• Управление командой</li>
              <li>• Участие в аукционах</li>
              <li>• Контроль качества</li>
              <li>• Распределение задач</li>
            </ul>
          </div>
        </div>

        <!-- Admin -->
        <div 
          @click="selectRole('admin')"
          class="group cursor-pointer bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 p-8 border-2 border-transparent hover:border-orange-500"
        >
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center group-hover:bg-orange-200 dark:group-hover:bg-orange-800 transition-colors">
              <CogIcon class="w-10 h-10 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-3">Admin</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              Администратор платформы
            </p>
            <ul class="text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <li>• Управление системой</li>
              <li>• Контроль пользователей</li>
              <li>• Аналитика и отчёты</li>
              <li>• Настройка AI</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Дополнительная информация -->
      <div class="mt-16 text-center">
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Ключевые возможности платформы
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <CalendarIcon class="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Автоматизация планирования
            </h4>
            <p class="text-gray-600 dark:text-gray-300">
              Синхронизация с календарями бронирований и автоматическое создание задач
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <CameraIcon class="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Контроль качества
            </h4>
            <p class="text-gray-600 dark:text-gray-300">
              Фотоотчёты "до/после", чек-листы и AI-оценка качества работ
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
              <BanknotesIcon class="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Прозрачные финансы
            </h4>
            <p class="text-gray-600 dark:text-gray-300">
              Автоматические расчёты, безопасные платежи и детальная отчётность
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  HomeIcon, 
  UserIcon, 
  BuildingOfficeIcon, 
  CogIcon,
  CalendarIcon,
  CameraIcon,
  BanknotesIcon
} from '@heroicons/vue/24/outline'

definePageMeta({
  layout: 'landing'
})

const { $router } = useNuxtApp()
const authStore = useAuthStore()

const selectRole = (role) => {
  authStore.setRole(role)
  $router.push(`/${role}/dashboard`)
}
</script> 