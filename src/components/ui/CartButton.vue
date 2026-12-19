<template>
  <button
    @click="cart.open()"
    type="button"
    class="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-blue-600 font-semibold text-sm transition"
  >
    <svg
      class="w-5 h-5"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
    <span class="hidden sm:inline">Корзина</span>
    <span
      v-if="cart.totalCount > 0"
      class="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#005BFF] text-white text-xs font-bold"
    >
      {{ cart.totalCount }}
    </span>
  </button>
</template>

<script setup>
import { useCartStore } from "../../stores/cart";
const cart = useCartStore();
</script>
