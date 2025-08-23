export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  
  if (!authStore.isAuthenticated) {
    return navigateTo('/')
  }
  
  // Разрешаем доступ ко всем ролям в демо-режиме
  // В реальном приложении здесь была бы проверка прав доступа
  const pathRole = to.path.split('/')[1] // Получаем роль из пути (host, cleaner, company, admin)
  
  if (pathRole && ['host', 'cleaner', 'company', 'admin'].includes(pathRole)) {
    // Обновляем роль в store при переходе на другую роль
    if (pathRole !== authStore.role) {
      authStore.setRole(pathRole)
    }
  }
})
