<template>
  <svg class="online-indicator" :width="size * 3" :height="size * 3">
    <circle
      :cx="size * 2"
      :cy="size * 2"
      :r="size"
      :fill="fill"
      :stroke="stroke || 'var(--grey)'"
      stroke-width="2"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue"

const props = defineProps<{
  size: number
  status?: string
  stroke?: string
}>()

const fill = computed(() => {
  if (props.status === "online") return "var(--green)"
  if (props.status === "idle") return "gold"
  if (props.status === "dnd") return "var(--red)"
  return "grey"
})
</script>
