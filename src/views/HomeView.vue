<template>
  <div class="h-screen bg-blue-200/10">
    <AppHeader />
    <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <HeroSlider />
      <AppCatalog />
      <AppCards />
    </div>
    <CartView />
  </div>
</template>

<script setup>
import AppCards from "../components/AppCards.vue";
import AppCatalog from "../components/AppCatalog.vue";
import AppHeader from "../components/AppHeader.vue";
import CartView from "./CartView.vue";
import HeroSlider from "../components/HeroSlider.vue";
</script>
