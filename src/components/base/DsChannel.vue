<script setup lang="ts">
import { computed } from 'vue'
import { CHANNEL } from '@/constants/semantic'
import DsIcon from './DsIcon.vue'
import type { Channel } from '@/types'

const props = defineProps<{ ch: Channel }>()
const c = computed(() => CHANNEL[props.ch])
</script>

<template>
  <span class="cell-channel">
    <DsIcon :name="c.icon" :size="15" />
    <span :style="{ color: c.color, fontWeight: 600 }">{{ c.label }}</span>
  </span>
</template>
