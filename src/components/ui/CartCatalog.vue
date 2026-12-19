<template>
  <div
    class="flex gap-3.5 p-3 rounded-2xl bg-[#F2F5F9]/70 border border-slate-100"
  >
    <img
      :src="image"
      :alt="title"
      class="w-16 h-20 rounded-xl object-cover shrink-0 bg-white"
    />
    <div class="flex-1 min-w-0 flex flex-col justify-between">
      <div>
        <div class="flex items-start justify-between gap-2">
          <h4 class="text-xs font-bold text-slate-800 line-clamp-2">
            {{ title }}
          </h4>
          <button
            @click="cart.removeItem(id)"
            type="button"
            class="text-slate-400 hover:text-[#F91155] text-xs p-0.5 cursor-pointer"
            title="Удалить"
          >
            ✕
          </button>
        </div>
        <p class="text-sm font-black text-[#F91155] mt-1">
          {{ currency.format(price * quantity) }}
        </p>
      </div>
      <div class="flex items-center gap-2 mt-2">
        <button
          @click="cart.decrease(id)"
          type="button"
          class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:border-[#005BFF] cursor-pointer"
        >
          −
        </button>
        <span class="text-xs font-extrabold w-6 text-center">{{
          quantity
        }}</span>
        <button
          @click="cart.increase(id)"
          type="button"
          class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:border-[#005BFF] cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from "../../stores/cart.js";
import { useCurrencyStore } from "../../stores/currency.js";

defineProps({
  id: { type: Number, required: true },
  image: { type: String, required: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const cart = useCartStore();
const currency = useCurrencyStore();
</script>
