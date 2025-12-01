<template lang="pug">
.customer-list
  Page(
    title="Customers"
  )
    LegacyCard
      Spinner(
        v-if="isLoading"
        size="large"
        style="text-align: center; padding: 2rem"
      )
      IndexTable(
        v-else
        :selectable="false"
        :resource-name="resourceName"
        :item-count="customers.length"
        :headings="headings"
        :pagination="pagination"
      )
        IndexTableRow(
          v-for="customer in customers"
          :key="customer.id"
          :id="String(customer.id)"
        )
          IndexTableCell
            BlockStack(
              gap="100"
            )
              Text(
                variant="bodyMd"
                as="span"
                font-weight="semibold"
                @click="goToTransactions(customer.id)"
                class="clickable-link"
              ) {{ customer.name || '' }}

              Text(
                variant="bodySm"
                as="span"
                tone="subdued"
                @click="goToTransactions(customer.id)"
                class="clickable-link"
              ) {{ customer.email }}

              Text(
                variant="bodySm"
                as="span"
                tone="subdued"
              ) {{ customer.phone }}

          IndexTableCell
            Text(
              variant="bodyMd"
              as="span"
            ) {{ customer.store_credit_balance }}

          IndexTableCell
            Text(
              variant="bodyMd"
              as="span"
            ) {{ formatDate(customer.created_at) }}

          IndexTableCell
            Text(
              variant="bodyMd"
              as="span"
            ) {{ formatDate(customer.updated_at) }}
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  Page,
  LegacyCard,
  IndexTable,
  Spinner,
  Text,
  BlockStack
} from '@ownego/polaris-vue'
import { useCustomers } from '@/uses/useCustomers'


const router = useRouter()
const {
  isLoading,
  customers,
  pagination
} = useCustomers()

const resourceName = {
  singular: 'customer',
  plural: 'customers'
}

const headings = [
  { title: 'Customer' },
  { title: 'Balance' },
  { title: 'Joined' },
  { title: 'Last Updated' }
]

const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
}

const goToTransactions = (customerId: number) => {
  router.push(`/customer/customer-transactions/${customerId}`)
}
</script>

<style scoped>
.clickable-link {
  cursor: pointer;
  text-decoration: none
}

.clickable-link:hover {
  text-decoration: underline;
  color: var(--p-color-text-interactive-hover)
}
</style>