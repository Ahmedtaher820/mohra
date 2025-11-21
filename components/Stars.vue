<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 5,
  },
})

const fills = computed(() => {
  const arr = []
  for (let i = 0; i < props.max; i++) {
    const diff = props.value - i
    const percent = Math.max(0, Math.min(diff, 1)) * 100
    arr.push(percent)
  }
  return arr
})
</script>

<template>
  <div class="flex items-center gap-1 pointer-events-none select-none">
    <span
      v-for="(fill, index) in fills"
      :key="index"
      class="text-2xl leading-none star"
      :style="{
        background: `linear-gradient(90deg, #facc15 ${fill}%, #4b5563 ${fill}%)`,
      }"
    >
      ★
    </span>

    <span class="ml-2 text-sm text-slate-400">
      {{ value.toFixed(1) }} / {{ max }}
    </span>
  </div>
</template>

<style scoped>
.star {
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
</style>
