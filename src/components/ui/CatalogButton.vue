<template>
  <button
    type="button"
    :class="[
      'shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-bold transition cursor-pointer',
      active
        ? 'bg-blue-500 text-white shadow-md shadow-slate-200/25'
        : 'bg-white text-slate-700 border border-slate-200 hover:bg-blue-500/50 hover:text-blue-500',
    ]"
  >
    <span>{{ icon }}</span>
    <span>{{ label }}</span>
    <span
      :class="[
        'text-xs px-2 py-0.5 rounded-full font-extrabold',
        active ? 'bg-white/20 text-white' : 'bg-[#F2F5F9] text-slate-500',
      ]"
    >
      {{ count }}
    </span>
  </button>
</template>

<script setup>
defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  count: { type: Number, required: true },
  active: { type: Boolean, default: false },
});
</script>
