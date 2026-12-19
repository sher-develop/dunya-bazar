<template>
  <section id="catalog" class="my-6">
    <div
      class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
    >
      <!-- Категории: свой горизонтальный скролл -->
      <div
        class="flex min-w-0 items-center gap-2 overflow-x-auto no-scrollbar py-1"
      >
        <CatalogButton
          v-for="cat in categories"
          :key="cat.id"
          :icon="cat.icon"
          :label="cat.label"
          :count="catalog.getCategoryCount(cat.id)"
          :active="catalog.selectedCategory === cat.id"
          @click="catalog.selectedCategory = cat.id"
        />
      </div>

      <!-- Валюта: на телефоне на всю ширину, на ПК 256px -->
      <select
        v-model="currency.selected"
        class="w-full md:w-64 shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
      >
        <option
          v-for="c in currency.currencies"
          :key="c.iso_code"
          :value="c.iso_code"
        >
          {{ c.iso_code }} · {{ c.name }}
        </option>
      </select>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue";
import CatalogButton from "./ui/CatalogButton.vue";
import { categories } from "../data/data";
import { useCatalogStore } from "../stores/catalog.js";
import { useCurrencyStore } from "../stores/currency.js";

const catalog = useCatalogStore();
const currency = useCurrencyStore();

onMounted(() => {
  currency.loadRates(); // выполнится, когда компонент появится на странице
});
</script>
