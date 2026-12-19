import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { supabase } from "../lib/supabaseClient.js";

export const useCatalogStore = defineStore("catalog", () => {
  const products = ref([]);
  const loading = ref(false);
  const error = ref("");

  const selectedCategory = ref("all");
  const searchQuery = ref("");

  async function loadProducts() {
    loading.value = true;
    error.value = "";

    const { data, error: err } = await supabase
      .from("products")
      .select("*")
      .order("id");

    if (err) {
      error.value = "Не удалось загрузить товары";
    } else {
      // переименовываем колонки под наши компоненты
      products.value = data.map((p) => ({
        ...p,
        priceUSD: Number(p.price_usd),
        oldPriceUSD: p.old_price_usd === null ? null : Number(p.old_price_usd),
      }));
    }
    loading.value = false;
  }

  const filteredProducts = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();
    return products.value.filter((p) => {
      const inCategory =
        selectedCategory.value === "all" ||
        p.category === selectedCategory.value;
      return inCategory && p.title.toLowerCase().includes(query);
    });
  });

  function getCategoryCount(id) {
    if (id === "all") return products.value.length;
    return products.value.filter((p) => p.category === id).length;
  }

  return {
    products,
    loading,
    error,
    selectedCategory,
    searchQuery,
    filteredProducts,
    loadProducts,
    getCategoryCount,
  };
});
