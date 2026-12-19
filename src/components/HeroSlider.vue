<template>
  <section aria-label="Промо-акции" class="my-6">
    <Swiper
      :modules="modules"
      :slides-per-view="1"
      :loop="true"
      :grab-cursor="true"
      :autoplay="{
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }"
      :pagination="{ clickable: true }"
      navigation
      class="hero-swiper rounded-2xl sm:rounded-3xl shadow-md bg-slate-900"
    >
      <SwiperSlide v-for="slide in heroSlides" :key="slide.id">
        <div
          class="relative min-h-60 sm:min-h-80 lg:min-h-90 flex items-center p-6 sm:p-10 lg:p-14 overflow-hidden"
          :class="slide.bgClass"
        >
          <!-- Фоновое фото справа -->
          <img
            :src="slide.image"
            :alt="slide.title"
            draggable="false"
            onerror="this.style.display = 'none'"
            class="absolute right-0 top-0 h-full w-full sm:w-3/5 object-cover object-center opacity-35 sm:opacity-85 pointer-events-none mask-fade"
          />

          <!-- Контент слайда -->
          <div class="relative z-10 max-w-xl space-y-3 sm:space-y-4 text-white">
            <span
              class="inline-flex px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-md"
            >
              {{ slide.badge }}
            </span>
            <h1
              class="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight"
            >
              {{ slide.title }}
            </h1>
            <p class="text-sm sm:text-base text-white/90 font-medium max-w-md">
              {{ slide.subtitle }}
            </p>
            <div class="pt-1 flex flex-wrap items-center gap-3">
              <button
                @click="applySlideFilter(slide.targetCategory)"
                type="button"
                class="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm sm:text-base shadow-lg transition active:scale-95 cursor-pointer"
              >
                {{ slide.ctaText }}
              </button>
              <span
                class="text-xs sm:text-sm font-semibold bg-black/25 px-3 py-1.5 rounded-xl backdrop-blur-sm"
              >
                Промокод <strong class="underline">DUNYA10</strong> на −10%
              </span>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { heroSlides } from "../data/data";
import { useCatalogStore } from "../stores/catalog.js";

const modules = [Autoplay, Navigation, Pagination];
const catalog = useCatalogStore();

function applySlideFilter(category) {
  catalog.selectedCategory = category;
  // плавно прокручиваем к списку товаров
  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
}
</script>

<style scoped>
.mask-fade {
  mask-image: linear-gradient(to right, transparent 0%, black 38%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 38%);
}

/* настройки Swiper через его CSS-переменные */
.hero-swiper {
  --swiper-navigation-color: #fff;
  --swiper-navigation-size: 22px;
  --swiper-pagination-color: #fff;
  --swiper-pagination-bullet-inactive-color: #fff;
  --swiper-pagination-bullet-inactive-opacity: 0.5;
}

/* стрелки только на экранах от 640px, как в твоём варианте */
.hero-swiper :deep(.swiper-button-prev),
.hero-swiper :deep(.swiper-button-next) {
  display: none;
}
@media (min-width: 640px) {
  .hero-swiper :deep(.swiper-button-prev),
  .hero-swiper :deep(.swiper-button-next) {
    display: flex;
  }
}
</style>
