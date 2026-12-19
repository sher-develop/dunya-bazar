<template>
  <div class="w-full md:flex-1 md:max-w-2xl">
    <div
      class="flex relative w-full rounded-xl border-2 border-blue-500 bg-white focus:ring-4 focus-within:outline-none focus-within:ring-blue-500/15 transition"
    >
      <input
        type="text"
        v-model="catalog.searchQuery"
        placeholder="Искать: худи, куртка, джинсы, кроссовки..."
        class="w-full py-2 pl-4 pr-20 text-sm sm:text-xs text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none rounded-xl"
      />
      <button
        v-if="catalog.searchQuery"
        @click="catalog.searchQuery = ''"
        type="button"
        aria-label="Очистить поиск"
        class="absolute right-12 p-1.5 text-slate-400 hover:text-slate-700 rounded-full transition"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
      <!-- Синяя кнопка поиска -->
      <button
        type="button"
        aria-label="Найти"
        class="m-0.5 px-3.5 py-1.5 bg-[#005BFF] hover:bg-[#004ED6] text-white rounded-lg transition flex items-center justify-center shrink-0"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          stroke-width="2.3"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCatalogStore } from "../../stores/catalog.js";
const catalog = useCatalogStore();
</script>
