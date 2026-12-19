<template>
  <div class="p-5 border-t border-slate-100 bg-slate-50/80 space-y-4">
    <!-- Промокод -->
    <div class="space-y-1.5">
      <input
        v-model="cart.promoCode"
        type="text"
        placeholder="Промокод (попробуйте DUNYA10)"
        class="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold uppercase focus:outline-none focus:border-[#005BFF]"
      />
      <p v-if="cart.promoApplied" class="text-xs font-bold text-emerald-600">
        ✓ Промокод DUNYA10 применён: скидка 10%
      </p>
    </div>

    <!-- Расчёт -->
    <div class="space-y-1.5 text-sm">
      <div class="flex justify-between text-slate-500">
        <span>Товары ({{ cart.totalCount }} шт.)</span>
        <span class="font-semibold text-slate-800">
          {{ currency.format(cart.subtotal) }}
        </span>
      </div>
      <div
        v-if="cart.promoApplied"
        class="flex justify-between text-emerald-600"
      >
        <span>Скидка по промокоду</span>
        <span class="font-bold">−{{ currency.format(cart.discount) }}</span>
      </div>
      <div
        class="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200"
      >
        <span>Итого к оплате</span>
        <span class="text-[#005BFF]">{{
          currency.format(cart.finalTotal)
        }}</span>
      </div>
    </div>

    <button
      @click="cart.checkout()"
      type="button"
      class="w-full py-3.5 rounded-xl bg-[#005BFF] hover:bg-[#004ED6] text-white font-extrabold text-sm shadow-lg shadow-[#005BFF]/25 transition active:scale-[0.99] cursor-pointer"
    >
      Оформить заказ · {{ currency.format(cart.finalTotal) }}
    </button>
  </div>
</template>

<script setup>
import { useCartStore } from "../../stores/cart.js";
import { useCurrencyStore } from "../../stores/currency.js";

const cart = useCartStore();
const currency = useCurrencyStore();
</script>
