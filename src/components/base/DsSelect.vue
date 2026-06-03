<script setup lang="ts">
/** 设计系统风格下拉（带语义圆点），与基准图筛选栏一致 */
import { ref, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'
import DsIcon from './DsIcon.vue'

interface Option {
  value: string
  label: string
  dot?: string
}

const props = defineProps<{
  modelValue: string
  options: Option[]
  placeholder?: string
  width?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [string] }>()

const open = ref(false)
const root = ref<HTMLElement | null>(null)
onClickOutside(root, () => (open.value = false))

const current = computed(() => props.options.find((o) => o.value === props.modelValue))

function choose(v: string) {
  emit('update:modelValue', v)
  open.value = false
}
</script>

<template>
  <div ref="root" class="ds-select" :style="{ width }">
    <div class="select-trigger" :class="{ 'is-open': open }" @click="open = !open">
      <span :style="{ color: current ? 'var(--text-primary)' : 'var(--text-placeholder)' }">
        {{ current ? current.label : placeholder }}
      </span>
      <DsIcon name="chevron-down" class="chevron" :size="16" />
    </div>
    <div v-if="open" class="select-menu">
      <div
        v-for="o in options"
        :key="o.value"
        class="select-option"
        :class="{ 'is-selected': o.value === modelValue }"
        @click="choose(o.value)"
      >
        <span
          v-if="o.dot"
          class="dot"
          :style="{ width: '7px', height: '7px', borderRadius: '50%', background: o.dot }"
        />
        {{ o.label }}
        <DsIcon v-if="o.value === modelValue" name="check" :size="15" style="margin-left: auto" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ds-select {
  position: relative;
}
.select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 30;
  width: max-content;
  min-width: 100%;
}
</style>
