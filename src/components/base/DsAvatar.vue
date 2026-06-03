<script setup lang="ts">
withDefaults(defineProps<{ name: string; color?: string; size?: number }>(), { size: 32 })
</script>

<template>
  <span
    class="avatar"
    :style="{ background: color, width: `${size}px`, height: `${size}px`, fontSize: `${size * 0.4}px` }"
  >
    {{ name.slice(0, 1) }}
  </span>
</template>
