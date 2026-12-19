import { defineStore } from "pinia";
import { ref } from "vue";

const CURRENCY_API = "https://api.frankfurter.dev/v2";

export const useCurrencyStore = defineStore("currency", () => {
  const currencies = ref([{ iso_code: "USD", name: "United States Dollar" }]);
  const selected = ref("USD");
  const rates = ref({ USD: 1 });
  const error = ref("");

  async function getJson(url) {
    const resolve = await fetch(url);
    if (!resolve.ok) throw new Error(resolve.status);
    return resolve.json();
  }

  async function loadRates() {
    error.value = "";
    try {
      // два запроса параллельно
      const [list, rows] = await Promise.all([
        getJson(`${CURRENCY_API}/currencies`),
        getJson(`${CURRENCY_API}/rates?base=USD`),
      ]);
      // превращаем массив в объект { EUR: ..., RUB: ... }
      rates.value = {
        USD: 1,
        ...Object.fromEntries(rows.map((r) => [r.quote, r.rate])),
      };

      // оставляем только валюты, для которых есть курс
      currencies.value = list.filter((c) => rates.value[c.iso_code]);
    } catch {
      error.value = "Не удалось загрузить курсы";
    }
  }

  function format(priceUSD) {
    const value = priceUSD * rates.value[selected.value];
    // крупные суммы без копеек, мелкие с двумя знаками
    const text = value.toLocaleString("ru-RU", {
      maximumFractionDigits: value >= 100 ? 0 : 2,
    });
    return `${selected.value} ${text}`;
  }
  return { currencies, selected, error, loadRates, format };
});
