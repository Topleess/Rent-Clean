<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Добавить объект</h1>
    <p class="text-gray-600 dark:text-gray-400">Простой мастер создания объекта (демо).</p>
    <div class="card p-6 space-y-4 max-w-2xl">
      <div>
        <label class="block text-sm font-medium mb-1">Адрес</label>
        <input class="input" v-model="form.address" placeholder="ул. Пример, 1, кв. 1" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium mb-1">Тип</label>
          <select class="select" v-model="form.type">
            <option>Студия</option>
            <option>1-комнатная</option>
            <option>2-комнатная</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Площадь, м²</label>
          <input class="input" type="number" v-model.number="form.area" />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Этаж</label>
          <input class="input" type="number" v-model.number="form.floor" />
        </div>
      </div>
      <div class="flex space-x-2">
        <button class="btn btn-primary" @click="save">Сохранить</button>
        <NuxtLink to="/host/properties" class="btn btn-secondary px-4 py-2 rounded-md">Отмена</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const appStore = useAppStore()
const form = reactive({
  address: '',
  type: 'Студия',
  area: 30,
  floor: 1
})

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const save = () => {
  appStore.addProperty({
    address: form.address,
    type: form.type,
    area: form.area,
    floor: form.floor,
    rooms: form.type === 'Студия' ? 1 : 2,
    entrance: '',
    nextCheckout: null,
    nextCheckin: null,
    status: 'available',
    rating: 0,
    cleaningWindow: 2,
    inventoryStatus: 'good',
    lastCleaning: null,
    photos: []
  })
  navigateTo('/host/properties')
}
</script>


