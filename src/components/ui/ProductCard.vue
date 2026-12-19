<template>
  <article
    class="group bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col border border-slate-100"
  >
    <!-- Блок изображения с бейджем скидки и категорией -->
    <div class="relative aspect-3/4 bg-slate-100 overflow-hidden">
      <img
        :src="image"
        :alt="title"
        onerror="
          this.src = 'https://placehold.co/600x800/E5EEFF/005BFF?text=OZON+Mini'
        "
        loading="lazy"
        class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
      />
      <!-- Бейдж Хит / Новинка -->
      <span
        v-if="tag"
        class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-blue-500 text-xs font-extrabold shadow-xs"
      >
        {{ tag }}
      </span>
    </div>
    <!-- Контентная часть карточки -->
    <div class="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
      <div class="space-y-1.5">
        <!-- Цена в стиле Ozon: символ валюты ПЕРЕД ценой + зачёркнутая старая цена -->
        <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span
            class="text-lg sm:text-xl font-black tracking-tight text-red-500"
          >
            {{ currency.format(price) }}
          </span>
          <span
            v-if="oldPrice"
            class="text-xs sm:text-sm text-slate-400 line-through font-medium"
          >
            {{ currency.format(oldPrice) }}
          </span>
        </div>
        <!-- Бренд и категория -->
        <div
          class="text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          {{ brand }} · {{ category }}
        </div>
        <!-- Название одежды -->
        <h3
          class="text-xs sm:text-sm font-semibold text-slate-800 line-clamp-2 leading-snug group-hover:text-[#005BFF] transition"
        >
          {{ title }}
        </h3>

        <!-- Рейтинг и отзывы -->
        <div class="flex items-center gap-1.5 text-xs pt-0.5">
          <span
            class="inline-flex items-center gap-0.5 font-bold text-slate-800"
          >
            <svg
              class="w-3.5 h-3.5 text-amber-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              />
            </svg>
            {{ rating }}
          </span>
          <span class="text-slate-400">· {{ reviews }} отзывов</span>
        </div>
      </div>
      <div class="pt-1">
        <!-- кнопка занимает оставшееся место -->
        <BaseButton
          v-if="cart.getQty(id) === 0"
          class="w-full py-2.5 px-4 rounded-xl bg-[#005BFF] hover:bg-[#004ED6] active:scale-[0.98] text-white font-bold text-xs sm:text-sm transition shadow-xs cursor-pointer uppercase"
          @click="add"
        >
          В корзину
        </BaseButton>

        <!-- счётчик -->
        <div
          v-else
          class="flex items-center justify-between bg-[#E5EEFF] rounded-xl p-1 border border-[#005BFF]/20"
        >
          <button
            type="button"
            aria-label="Уменьшить количество"
            @click="cart.decrease(id)"
            class="w-8 h-8 rounded-lg bg-white text-[#005BFF] hover:bg-[#005BFF] hover:text-white font-black text-base flex items-center justify-center transition shadow-2xs"
          >
            −
          </button>
          <span class="text-xs sm:text-sm font-extrabold text-[#005BFF]">
            {{ cart.getQty(id) }} шт.
          </span>
          <button
            type="button"
            aria-label="Увеличить количество"
            @click="add"
            class="w-8 h-8 rounded-lg bg-white text-[#005BFF] hover:bg-[#005BFF] hover:text-white font-black text-base flex items-center justify-center transition shadow-2xs"
          >
            +
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useCurrencyStore } from "../../stores/currency";
import { useCartStore } from "../../stores/cart.js";
import BaseButton from "../../components/ui/BaseButton.vue";
const currency = useCurrencyStore();
const cart = useCartStore();

const props = defineProps({
  id: { type: Number, required: true },
  image: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  oldPrice: { type: Number, default: null },
  rating: { type: Number, required: true },
  reviews: { type: Number, required: true },
  tag: { type: String, default: null },
});

function add() {
  cart.addToCart({
    id: props.id,
    title: props.title,
    image: props.image,
    price: props.price,
  });
}
</script>
