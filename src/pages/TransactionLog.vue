<template lang="pug">
.Transactions
Page(title="Transactions")
    LegacyCard
        Tabs(
            :tabs="tabs"
            :selected="selectedTab"
            @select="handleTabChange"
        )

        Spinner(
            v-if="isLoading" 
            size="large"
            style="text-align: center; padding: 2rem")

        IndexTable(
            v-else
            :selectable="false"
            :resource-name="resourceName"
            :item-count="filteredTransactions.length"
            :headings="headings" 
        )
            IndexTableRow(
                v-for="tx in filteredTransactions"
                :key="tx.id"
                :id="String(tx.id)"
            )
                IndexTableCell
                    Text(
                        variant="bodyMd" 
                        as="span" 
                        font-weight="semibold"
                    ) {{ tx.name_earning_rule || tx.description || 'N/A' }}

                IndexTableCell
                    Text(
                        variant="bodyMd" 
                        as="span"
                        tone="subdued"
                    ) {{ tx.email_user }}

                IndexTableCell
                    Text(
                        variant="bodyMd"
                        as="span"
                    ) {{ formatPoints(tx.amount) }}

                IndexTableCell
                    Text(
                        variant="bodyMd"
                        as="span"
                        tone="subdued"
                    ) {{ formatDate(tx.processed_at) }}

</template>

<script setup lang="ts">
import {
    Page,
    Tabs,
    LegacyCard,
    IndexTable,
    Spinner,
    Text,
} from '@ownego/polaris-vue';
import { useTransactions } from '@/uses/useTransactions';

const {
    isLoading,
    tabs,
    selectedTab,
    filteredTransactions,
    handleTabChange,
} = useTransactions();

const resourceName = {
    singular: 'transaction',
    plural: 'transactions',
};

const headings = [
    { title: 'Action' },
    { title: 'Customer' },
    { title: 'Points' },
    { title: 'Date' },
];

//helper
const formatPoints = (amount: number): string => {
    return amount > 0 ? `+${amount}` : String(amount);
};


const formatDate = (dateString: string | null): string => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
};
</script>