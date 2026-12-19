<template>
  <Transition name="fade">
    <div
      v-if="cart.isOpen"
      @click.self="cart.close()"
      class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end"
    >
      <aside
        class="panel w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
      >
        <!-- Шапка -->
        <div
          class="px-5 py-4 border-b border-slate-100 flex items-center justify-between"
        >
          <h2 class="text-lg font-black text-slate-900">Корзина</h2>
          <button
            @click="cart.close()"
            type="button"
            aria-label="Закрыть корзину"
            class="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <!-- Список товаров -->
        <div class="flex-1 overflow-y-auto p-5 space-y-4">
          <div
            v-if="cart.items.length === 0"
            class="h-full flex flex-col items-center justify-center text-center py-12 space-y-3"
          >
            <p class="font-bold text-slate-800">В корзине пока пусто</p>
            <p class="text-xs text-slate-500 max-w-xs">
              Добавьте понравившуюся одежду из каталога, и она появится здесь.
            </p>
          </div>
          <CartCatalog
            v-for="item in cart.items"
            :key="item.id"
            :id="item.id"
            :image="item.image"
            :title="item.title"
            :price="item.price"
            :quantity="item.qty"
          />
        </div>
        <CartSummary v-if="cart.items.length > 0" />
      </aside>
    </div>
  </Transition>
</template>

<script setup>
import CartCatalog from "../components/ui/CartCatalog.vue";
import CartSummary from "../components/ui/CartSummary.vue";
import { useCartStore } from "../stores/cart.js";
import { useCurrencyStore } from "../stores/currency.js";

const cart = useCartStore();
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* панель выезжает справа */
.fade-enter-active .panel,
.fade-leave-active .panel {
  transition: transform 0.3s;
}
.fade-enter-from .panel,
.fade-leave-to .panel {
  transform: translateX(100%);
}
</style>
