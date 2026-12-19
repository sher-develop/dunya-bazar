<template>
  <section class="space-y-4 my-6">
    <p v-if="catalog.loading" class="text-center text-slate-400 py-10">
      Загрузка товаров…
    </p>
    <p v-else-if="catalog.error" class="text-center text-red-500 py-10">
      {{ catalog.error }}
    </p>
    <p
      v-else-if="catalog.filteredProducts.length === 0"
      class="text-center text-slate-400 py-10"
    >
      Ничего не найдено
    </p>

    <div
      v-else
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
    >
      <ProductCard
        v-for="p in catalog.filteredProducts"
        :key="p.id"
        :id="p.id"
        :title="p.title"
        :image="p.image"
        :brand="p.brand"
        :category="p.category"
        :old-price="p.oldPriceUSD"
        :price="p.priceUSD"
        :rating="p.rating"
        :reviews="p.reviews"
        :tag="p.tag"
      />
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue";
import { useCatalogStore } from "../stores/catalog.js";
import ProductCard from "./ui/ProductCard.vue";

const catalog = useCatalogStore();

onMounted(() => {
  catalog.loadProducts();
});
</script>
