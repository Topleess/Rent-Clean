<template>
  <div class="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
    <header class="bg-white dark:bg-gray-800 shadow">
      <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
        <div class="text-xl font-bold">Мой сайт</div>
        <div class="hidden md:flex space-x-6">
          <NuxtLink to="/" class="hover:text-blue-500 transition-colors">Главная</NuxtLink>
          <NuxtLink to="/about" class="hover:text-blue-500 transition-colors">Обо мне</NuxtLink>
          <NuxtLink to="/projects" class="hover:text-blue-500 transition-colors">Проекты</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-blue-500 transition-colors">Контакты</NuxtLink>
        </div>
        <button class="md:hidden focus:outline-none" @click="isMenuOpen = !isMenuOpen">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>
      <div v-if="isMenuOpen" class="md:hidden px-4 py-2 bg-white dark:bg-gray-800 shadow-md">
        <div class="flex flex-col space-y-3 pb-3">
          <NuxtLink to="/" class="hover:text-blue-500 transition-colors" @click="isMenuOpen = false">Главная</NuxtLink>
          <NuxtLink to="/about" class="hover:text-blue-500 transition-colors" @click="isMenuOpen = false">Обо мне</NuxtLink>
          <NuxtLink to="/projects" class="hover:text-blue-500 transition-colors" @click="isMenuOpen = false">Проекты</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-blue-500 transition-colors" @click="isMenuOpen = false">Контакты</NuxtLink>
        </div>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8 flex-grow">
      <slot />
    </main>
    <footer class="bg-white dark:bg-gray-800 shadow-inner">
      <div class="container mx-auto px-4 py-6 text-center text-sm">
        <p>&copy; {{ new Date().getFullYear() }} Мой сайт. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const isMenuOpen = ref(false);
</script> 