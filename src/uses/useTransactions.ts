import { ref, computed, onMounted } from 'vue';
import type { Transaction, TransactionType } from '@/types/Transaction';
import { TransactionService } from '@/services/TransactionService';

type TabFilter = 'all' | TransactionType;

export function useTransactions() {
  const allTransactions = ref<Transaction[]>([]);
  const isLoading = ref(true);
  const selectedTab = ref(0);

  const tabs: { id: TabFilter, content: string }[] = [
    { id: 'all', content: 'All transactions' },
    { id: 'earn', content: 'Earn points' },
    { id: 'redeem', content: 'Redeem points' },
  ];

  const filteredTransactions = computed(() => {
    const currentTabId = tabs[selectedTab.value].id;

    if (currentTabId === 'all') {
      return allTransactions.value;
    }
    
    return allTransactions.value.filter(tx => tx.type === currentTabId);
  });

  const handleTabChange = (index: number) => {
    selectedTab.value = index;
  };

  const fetchTransactions = async () => {
    try {
      isLoading.value = true;
      allTransactions.value = await TransactionService.getTransactions();
    } catch (e) {
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(fetchTransactions);

  return {
    isLoading,
    tabs,
    selectedTab,
    filteredTransactions,
    handleTabChange,
  };
}