import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    properties: [
      {
        id: 1,
        address: 'ул. Тверская, 15, кв. 42',
        type: 'Студия',
        area: 35,
        rooms: 1,
        floor: 7,
        entrance: '1-й подъезд, код 1234',
        nextCheckout: '2024-08-25T14:00:00',
        nextCheckin: '2024-08-25T16:00:00',
        status: 'occupied',
        rating: 4.8,
        cleaningWindow: 2, // часы между выездом и заездом
        inventoryStatus: 'good',
        lastCleaning: '2024-08-20T10:00:00',
        photos: []
      },
      {
        id: 2,
        address: 'пр. Мира, 88, кв. 156',
        type: '2-комнатная',
        area: 65,
        rooms: 2,
        floor: 12,
        entrance: '3-й подъезд, код 5678',
        nextCheckout: '2024-08-26T12:00:00',
        nextCheckin: '2024-08-26T15:00:00',
        status: 'cleaning_scheduled',
        rating: 4.9,
        cleaningWindow: 3,
        inventoryStatus: 'low',
        lastCleaning: '2024-08-22T09:00:00',
        photos: []
      }
    ],
    
    cleaningJobs: [
      {
        id: 1,
        propertyId: 1,
        propertyAddress: 'ул. Тверская, 15, кв. 42',
        date: '2024-08-25',
        timeWindow: { start: '14:00', end: '16:00' },
        status: 'scheduled', // scheduled, in_progress, completed, disputed
        cleaner: null,
        company: null,
        price: 2500,
        duration: 120, // минуты
        aiScore: null,
        checklist: [],
        photos: { before: [], after: [] },
        issues: []
      },
      {
        id: 2,
        propertyId: 2,
        propertyAddress: 'пр. Мира, 88, кв. 156',
        date: '2024-08-26',
        timeWindow: { start: '12:00', end: '15:00' },
        status: 'completed',
        cleaner: { id: 1, name: 'Мария Иванова', rating: 4.9 },
        company: null,
        price: 3200,
        duration: 150,
        aiScore: 92,
        checklist: [
          { id: 1, room: 'Кухня', task: 'Помыть плиту', completed: true },
          { id: 2, room: 'Ванная', task: 'Почистить сантехнику', completed: true },
          { id: 3, room: 'Гостиная', task: 'Пропылесосить', completed: true }
        ],
        photos: { 
          before: ['before1.jpg', 'before2.jpg'], 
          after: ['after1.jpg', 'after2.jpg'] 
        },
        issues: []
      }
    ],

    availableCleaners: [
      {
        id: 1,
        name: 'Мария Иванова',
        rating: 4.9,
        completedJobs: 156,
        pricePerHour: 800,
        specializations: ['Студии', 'Квартиры'],
        languages: ['Русский', 'Английский'],
        workRadius: 15, // км
        availability: 'available',
        phone: '+7 (999) 123-45-67',
        documents: { selfEmployed: true }
      },
      {
        id: 2,
        name: 'Анна Петрова',
        rating: 4.7,
        completedJobs: 89,
        pricePerHour: 750,
        specializations: ['Квартиры', 'Дома'],
        languages: ['Русский'],
        workRadius: 20,
        availability: 'busy',
        phone: '+7 (999) 234-56-78',
        documents: { selfEmployed: true }
      }
    ],

    companies: [
      {
        id: 1,
        name: 'Компания "Чистота"',
        rating: 4.8,
        completedJobs: 1240,
        priceRange: { min: 700, max: 1200 },
        staff: 25,
        workRadius: 30,
        specializations: ['Квартиры', 'Офисы', 'Дома'],
        availability: 'available',
        phone: '+7 (495) 123-45-67',
        email: 'info@chistota.ru'
      }
    ],

    notifications: [
      {
        id: 1,
        type: 'info',
        title: 'Новая уборка назначена',
        message: 'Уборка в квартире на ул. Тверская назначена на завтра в 14:00',
        time: '2024-08-24T10:30:00',
        read: false
      }
    ]
  }),

  getters: {
    getPropertyById: (state) => (id) => {
      return state.properties.find(p => p.id === id)
    },
    
    getJobsByProperty: (state) => (propertyId) => {
      return state.cleaningJobs.filter(job => job.propertyId === propertyId)
    },

    todaysJobs: (state) => {
      const today = new Date().toISOString().split('T')[0]
      return state.cleaningJobs.filter(job => job.date === today)
    },

    upcomingJobs: (state) => {
      const today = new Date()
      return state.cleaningJobs.filter(job => new Date(job.date) > today)
    },

    unreadNotifications: (state) => {
      return state.notifications.filter(n => !n.read)
    }
  },

  actions: {
    addProperty(property) {
      property.id = Date.now()
      this.properties.push(property)
    },

    updateProperty(id, updates) {
      const index = this.properties.findIndex(p => p.id === id)
      if (index !== -1) {
        this.properties[index] = { ...this.properties[index], ...updates }
      }
    },

    addCleaningJob(job) {
      job.id = Date.now()
      this.cleaningJobs.push(job)
    },

    updateJob(id, updates) {
      const index = this.cleaningJobs.findIndex(j => j.id === id)
      if (index !== -1) {
        this.cleaningJobs[index] = { ...this.cleaningJobs[index], ...updates }
      }
    },

    markNotificationRead(id) {
      const notification = this.notifications.find(n => n.id === id)
      if (notification) {
        notification.read = true
      }
    },

    addNotification(notification) {
      notification.id = Date.now()
      notification.time = new Date().toISOString()
      notification.read = false
      this.notifications.unshift(notification)
    }
  }
})
