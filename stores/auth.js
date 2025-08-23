import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    role: null,
    isAuthenticated: false,
    selectedProperties: []
  }),

  getters: {
    isHost: (state) => state.role === 'host',
    isCleaner: (state) => state.role === 'cleaner', 
    isCompany: (state) => state.role === 'company',
    isAdmin: (state) => state.role === 'admin',
    userDisplayName: (state) => state.user?.name || 'Пользователь'
  },

  actions: {
    setRole(role) {
      this.role = role
      // Симуляция авторизации для демо
      this.isAuthenticated = true
      this.user = {
        id: Date.now(),
        name: this.getUserNameByRole(role),
        email: `demo@${role}.com`,
        avatar: null
      }
    },

    getUserNameByRole(role) {
      const names = {
        host: 'Владелец Квартир',
        cleaner: 'Клинер Мария',
        company: 'Компания "Чистота"',
        admin: 'Администратор'
      }
      return names[role] || 'Пользователь'
    },

    logout() {
      this.user = null
      this.role = null
      this.isAuthenticated = false
      this.selectedProperties = []
    },

    addProperty(property) {
      this.selectedProperties.push(property)
    },

    removeProperty(propertyId) {
      this.selectedProperties = this.selectedProperties.filter(p => p.id !== propertyId)
    }
  }
})
