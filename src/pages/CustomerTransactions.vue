<template lang="pug">
.customer-transactions
  Page(
    :title="pageTitle"
    :back-action="backAction"
  )
    Layout
      LayoutSection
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
            :item-count="transactions.length"
            :headings="headings"
            :pagination="pagination"
          )
            IndexTableRow(
              v-for="tx in transactions"
              :key="tx.id"
              :id="String(tx.id)"
            )
              IndexTableCell
                BlockStack(gap="100")
                  Text(
                    variant="bodyMd"
                    as="span"
                    font-weight="semibold"
                  ) {{ formatSource(tx.source) }}
                  Text(
                    variant="bodySm"
                    as="span"
                    tone="subdued"
                  ) {{ tx.id }}

              IndexTableCell
                Badge(
                  :tone="getTypeTone(tx.type)"
                ) {{ tx.type.toUpperCase() }}

              IndexTableCell
                Text(
                  variant="bodyMd"
                  as="span"
                  :tone="getAmountTone(tx.amount)"
                  font-weight="bold"
                ) {{ formatAmount(tx.amount) }}

              IndexTableCell
                Badge(
                  :tone="getStatusTone(tx.status)"
                ) {{ tx.status }}

              IndexTableCell
                Text(
                  variant="bodyMd"
                  as="span"
                  alignment="end"
                  tone="subdued"
                ) {{ formatDate(tx.created_at) }}
      
      LayoutSection(variant="oneThird")
        LegacyCard(title="Customer Details")
          LegacyCard.Section
            BlockStack(gap="200")
              Text(
                as="p"
                variant="bodyMd"
                font-weight="semibold"
              ) {{ customer?.name || 'No Name' }}
              Text(
                as="p"
                tone="subdued"
              ) {{ customer?.email || 'N/A' }}
              Text(
                as="p"
                tone="subdued"
              ) {{ customer?.phone || 'No Phone' }}
          
          LegacyCardSection(title="Current Balance")
            Text(
              as="h2"
              variant="headingLg"
            ) {{ customer?.store_credit_balance || 0 }} points

</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  Page, 
  LegacyCard, 
  IndexTable, 
  Spinner, 
  Text,
  Badge,
  Layout,
  BlockStack
} from '@ownego/polaris-vue'
import { useCustomerTransactions } from '@/uses/useCustomerTransactions'

const router = useRouter()
const { 
  customer, 
  transactions, 
  isLoading, 
  pagination 
} = useCustomerTransactions()

const resourceName = { singular: 'transaction', plural: 'transactions' }

const headings = [
  { title: 'Source / ID' },
  { title: 'Type' },
  { title: 'Amount' },
  { title: 'Status' },
  { title: 'Date' }
]

const pageTitle = computed(() => {
  return customer.value?.name 
    ? `Transactions - ${customer.value.name}` 
    : 'Customer Transactions'
})

const backAction = {
  content: 'Customers',
  onAction: () => router.push('/customer')
}

// Helpers Format
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
  })
}

const formatSource = (source: string) => {
  return source?.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'N/A'
}

const formatAmount = (amount: number) => {
  return amount > 0 ? `+${amount}` : `${amount}`
}

const getTypeTone = (type: string) => {
  if (type === 'earn') return 'success'
  if (type === 'redeem') return 'critical'
  return undefined
}

const getAmountTone = (amount: number) => {
  if (amount > 0) return 'success'
  if (amount < 0) return 'critical'
  return undefined
}

const getStatusTone = (status: string) => {
  if (status === 'completed') return 'success'
  if (status === 'failed') return 'critical'
  return 'attention'
}
</script>