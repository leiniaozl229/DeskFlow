<script setup lang="ts">
import DsIcon from './DsIcon.vue'

defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [boolean]; toggle: [] }>()

function onClick(e: MouseEvent) {
  e.stopPropagation()
  emit('toggle')
}
</script>

<template>
  <span class="checkbox" :class="{ on: modelValue }" @click="onClick">
    <DsIcon v-if="modelValue" name="check" :size="12" />
  </span>
</template>
