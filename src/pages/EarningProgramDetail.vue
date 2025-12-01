<template lang="pug">
.earning-program-detail(v-if="!isLoading && rule.id")
  Page(
    :title="rule.name"
    :primaryAction="{ content: 'Save', onAction: saveRule, loading: isSaving }"
    :back-action="{ onAction: navigateBack }"
  )
    template(#pageTitle)
      Badge(
        :tone="rule.is_active ? 'success' : undefined"
      ) {{ rule.is_active ? "Active" : "Inactive" }}

    Layout
      LayoutSection
        BlockStack(gap="400")

          // First login
          LegacyCard(
            v-if="rule.event === 'first_login'" 
            title="Earning points"
          )
            LegacyCardSection
              BlockStack(gap="300")
                Text(
                  as="p" 
                  tone="subdued"
                ) Existing customers will earn a reward on their first sign-in after the rule is active
                TextField(
                  label="Enter point value(s)"
                  v-model="fixedAmountModel"
                  type="number"
                  autoComplete="off"
                )

          // Cashback order
          LegacyCard(
            v-if="rule.event === 'order_cashback'"
            title="Value"
          )
            LegacyCardSection
              BlockStack(gap="300")
                Select(
                  label="Value type"
                  :options="valueTypeOptions"
                  v-model="valueTypeModel"
                )

                // percentage
                InlineStack(
                  v-if="rule.type === 'percentage'"
                  gap="300"
                  align="start"
                )
                  div(style="flex: 1")
                    TextField(
                      label="points"
                      v-model="percentageRateModel"
                      type="number"
                      autoComplete="off"
                    )
                  div(style="flex: 1")
                    TextField(
                      label="đ"
                      v-model="minimumOrderModel"
                      type="number"
                      autoComplete="off"
                    )

                // fixed
                TextField(
                  v-if="rule.type === 'fixed'"
                  label="Points awarded"
                  v-model="fixedAmountModel"
                  type="number"
                  autoComplete="off"
                )

      LayoutSection(variant="oneThird")
        BlockStack(gap="400")
          LegacyCard(title="Status")
            LegacyCardSection
              Select(
                label="Status"
                label-hidden
                :options="['Active', 'Inactive']"
                v-model="statusModel"
              )

          LegacyCard(title="Summary")
            LegacyCardSection
              BlockStack(gap="200")
                Text(
                  as="h3"
                  variant="headingSm"
                ) Rule overview
                Text(
                  as="p"
                  tone="subdued"
                ) {{ summaryText }}
              
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Page,
  Layout,
  LegacyCard,
  Text,
  BlockStack,
  Select,
  TextField,
  InlineStack,
  Badge
} from '@ownego/polaris-vue'
import { useRouter } from 'vue-router'
import { useEarningRuleDetail } from '@/uses/useEarningRuleDetail'

const { rule, isLoading, isSaving, saveRule } = useEarningRuleDetail()
const router = useRouter()

const navigateBack = () => router.push('/program/earning-program')

const statusModel = computed({
  get: () => rule.value.is_active ? 'Active' : 'Inactive',
  set: (val) => { rule.value.is_active = val === 'Active' }
})

const fixedAmountModel = computed({
  get: () => String(rule.value.fixed_amount ?? ''),
  set: (val) => { rule.value.fixed_amount = val === '' ? null : Number(val) }
})

const percentageRateModel = computed({
  get: () => String(rule.value.percentage_rate ?? '0'), 
  set: (val) => { rule.value.percentage_rate = val === '' ? null : Number(val) }
})

const minimumOrderModel = computed({
  get: () => String(rule.value.minimum_order_amount ?? '1'),
  set: (val) => { rule.value.minimum_order_amount = val === '' ? null : Number(val) }
})

const valueTypeOptions = [
  { label: 'Increments of points', value: 'percentage' },
  { label: 'Fixed amount', value: 'fixed' }
]
const valueTypeModel = computed({
  get: () => rule.value.type,
  set: (val) => { rule.value.type = val as 'fixed' | 'percentage' }
})

const summaryText = computed(() => {
  const r = rule.value
  if (r.event === 'first_login') {
    return `Customers earn ${r.fixed_amount} points for completing this action.`
  }
  if (r.event === 'order_cashback') {
    if (r.type === 'fixed') {
      return `Customers earn ${r.fixed_amount} points for completing an order.`
    }
    if (r.type === 'percentage') {
      return `Customers earn ${r.fixed_amount} points for every ₫${r.minimum_order_amount} spent.`
    }
  }
  if (r.event === 'birthday') {
    return `Customers earn ${r.fixed_amount} points on their birthday.`
  }
  return 'Rule summary.'
})
</script>