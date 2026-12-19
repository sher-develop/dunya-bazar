import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useCartStore = defineStore("cart", () => {
  const items = ref([]);
  const isOpen = ref(false); // открыто ли окно корзины
  const promoCode = ref("");
  const PROMO = { code: "DUNYA10", percent: 10 };

  // промокод применён, если введён правильно (регистр не важен)
  const promoApplied = computed(
    () => promoCode.value.trim().toUpperCase() === PROMO.code,
  );

  // сумма без скидки (в USD)
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.qty, 0),
  );

  const discount = computed(() =>
    promoApplied.value ? (subtotal.value * PROMO.percent) / 100 : 0,
  );

  const finalTotal = computed(() => subtotal.value - discount.value);

  function checkout() {
    // позже здесь будет отправка заказа
    items.value = [];
    promoCode.value = "";
    isOpen.value = false;
  }

  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.qty, 0),
  );

  // общая сумма в долларах
  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.qty, 0),
  );

  function getQty(id) {
    return items.value.find((item) => item.id === id)?.qty ?? 0;
  }

  function addToCart(product) {
    const found = items.value.find((item) => item.id === product.id);
    if (found) found.qty++;
    else items.value.push({ ...product, qty: 1 });
  }

  function increase(id) {
    const found = items.value.find((item) => item.id === id);
    if (found) found.qty++;
  }

  function decrease(id) {
    const found = items.value.find((item) => item.id === id);
    if (!found) return;
    found.qty--;
    if (found.qty === 0) removeItem(id);
  }

  function removeItem(id) {
    items.value = items.value.filter((item) => item.id !== id);
  }

  function open() {
    isOpen.value = true;
  }
  function close() {
    isOpen.value = false;
  }

  return {
    items,
    isOpen,
    promoCode,
    promoApplied,
    totalCount,
    subtotal,
    discount,
    finalTotal,
    getQty,
    addToCart,
    increase,
    decrease,
    removeItem,
    open,
    close,
    checkout,
  };
});
