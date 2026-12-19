<template>
  <div class="flex items-center justify-center gap-2">
    <div
      class="bg-blue-500 text-white uppercase font-black tracking-tight text-xl sm:text-2xl px-3.5 py-1.5 rounded-xl shadow-sm group-hover:bg-blue-600 transition"
    >
      {{ name }}
    </div>
    <div class="flex flex-col leading-none">
      <p class="text-xs text-blue-600 uppercase font-bold tracking-wider">
        {{ name }}
      </p>
      <p class="text-sm text-slate-400">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  name: { type: String, rquired: true },
  description: { type: String, required: true },
});
</script>
