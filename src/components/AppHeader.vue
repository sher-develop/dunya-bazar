<template>
  <div
    class="sticky top-0 z-40 bg-white shadow-sm border-b border-slate-200/80 w-full"
  >
    <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <div
        class="flex flex-wrap md:flex-nowrap items-center justify-between gap-3 py-3"
      >
        <AppLogo class="order-1" name="Dunya" description="Bazar" />
        <AppSearch class="order-3 md:order-2" />
        <CartButton class="order-2 md:order-3" />
      </div>
    </div>
  </div>
</template>

<script setup>
import AppLogo from "./ui/AppLogo.vue";
import AppSearch from "./ui/AppSearch.vue";
import CartButton from "./ui/CartButton.vue";
</script>
