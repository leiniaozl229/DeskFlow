<script setup lang="ts">
/** 工单状态流转步骤条：done=绿、active=蓝+ring、upcoming=灰。 */
import DsIcon from '@/components/base/DsIcon.vue'

withDefaults(
  defineProps<{ current: number; steps?: string[]; times?: string[] }>(),
  {
    steps: () => ['已创建', '已分配', '处理中', '已解决', '已关闭'],
    times: () => ['10:02', '10:05', '进行中', '—', '—'],
  },
)
</script>

<template>
  <div class="steps">
    <template v-for="(s, i) in steps" :key="s">
      <div class="step" :class="{ 'is-done': i < current, 'is-active': i === current }">
        <div class="step-node">
          <DsIcon v-if="i < current" name="check" :size="15" />
          <template v-else>{{ i + 1 }}</template>
        </div>
        <div>
          <div class="step-label">{{ s }}</div>
          <div class="step-sub">{{ times[i] }}</div>
        </div>
      </div>
      <div v-if="i < steps.length - 1" class="step-line" :class="{ 'is-done': i < current }" />
    </template>
  </div>
</template>
