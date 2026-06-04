<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchTicket } from '@/api/tickets'
import TicketDetailContent from './TicketDetailContent.vue'
import EmptyState from '@/components/pro/EmptyState.vue'
import type { Ticket } from '@/types'

const route = useRoute()
const router = useRouter()
const ticket = ref<Ticket | null>(null)
const loading = ref(true)

onMounted(async () => {
  ticket.value = (await fetchTicket(route.params.id as string)) || null
  loading.value = false
})

function back() {
  router.push({ name: 'tickets' })
}
</script>

<template>
  <TicketDetailContent v-if="ticket" :ticket="ticket" @back="back" />
  <div v-else-if="!loading" class="content">
    <EmptyState icon="search-x" title="工单不存在" desc="该工单可能已被关闭或删除。">
      <button class="btn btn-primary" @click="back">返回工单列表</button>
    </EmptyState>
  </div>
</template>

<style scoped>
.content {
  flex: 1;
  padding: var(--space-6);
}
</style>
