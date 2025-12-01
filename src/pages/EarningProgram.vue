<template lang="pug">
.earning-program
  Page(
    title="Earn points"
    :back-action="backAction"
  )
    LegacyCard
      Tabs(
        :tabs="tabs"
        :selected="selectedTab"
        @select="handleTabChange"
      )
      div(
        style="margin-top: var(--p-space-400)"
      )
        Spinner(
          v-if="isLoading"
          size="large"
          style="text-align: center; padding: 2rem"
        )
        
        IndexTable(
          v-else
          :selectable="false"
          :resource-name="resourceName"
          :item-count="filteredRules.length"
          :headings="[{title: 'Program name'}, {title: 'Status'}, {title: 'Points'}]"
        )
          IndexTableRow(
            v-for="rule in filteredRules"
            :key="rule.id"
            :id="String(rule.id)"
          )
            IndexTableCell
              InlineStack(
                gap="400"
                block-align="center"
                :wrap="false"
              )
                Text(
                  variant="bodyMd"
                  as="span"
                  @click="goToDetail(rule.id)"
                  class="clickable-link"
                ) {{ rule.name }}

            IndexTableCell
              Badge(
                :tone="rule.is_active ? 'success' : undefined"
              ) {{ rule.is_active ? 'Active' : 'Inactive' }}

            IndexTableCell
              Text(
                variant="bodyMd"
                as="span"
              ) {{ rule.fixed_amount }} points
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  Page,
  Tabs,
  LegacyCard,
  IndexTable,
  Spinner,
  Badge,
  Text,
  InlineStack
} from '@ownego/polaris-vue'


import { useEarningRules } from '@/uses/useEarningRules'

const {
  isLoading,
  tabs,
  selectedTab,
  filteredRules,
  handleTabChange
} = useEarningRules()

const router = useRouter()
const backAction = {
  content: 'Program',
  onAction: () => router.push('/program')
}
const resourceName = {
  singular: 'program',
  plural: 'programs'
}
const goToDetail = (id: number) => {
  router.push(`/program/earning-program/${id}`)
}

</script>

<style scoped>
.clickable-link {
  cursor: pointer;
  text-decoration: none;
}

.clickable-link:hover {
  text-decoration: underline;
  color: var(--p-color-text-interactive-hover);
}
</style>