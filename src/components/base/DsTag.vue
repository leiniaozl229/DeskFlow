<script setup lang="ts">
/**
 * 状态 / 优先级标签 —— 入参为枚举值，组件内部决定颜色文案。
 * 禁止页面自己拼 .tag-* class。语义映射唯一来源：constants/semantic。
 */
import { computed } from 'vue'
import { STATUS, PRIORITY } from '@/constants/semantic'
import type { TicketStatus, TicketPriority } from '@/types'

const props = defineProps<{
  status?: TicketStatus
  priority?: TicketPriority
  cls?: string
  square?: boolean
}>()

const resolved = computed(() => {
  if (props.status) return STATUS[props.status]
  if (props.priority) return PRIORITY[props.priority]
  return null
})
</script>

<template>
  <span
    v-if="resolved"
    class="tag"
    :class="[resolved.cls, { 'tag-sq': square }]"
  >
    <span class="dot" />{{ resolved.label }}
  </span>
  <span v-else class="tag" :class="[cls || 'tag-neutral', { 'tag-sq': square }]">
    <slot />
  </span>
</template>
