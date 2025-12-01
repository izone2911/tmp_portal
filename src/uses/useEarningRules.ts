import { ref, computed, onMounted } from 'vue';
import { EarningRuleService } from '@/services/EarningRuleService';
import type { EarningRule } from '@/types/EarningRule';

export function useEarningRules() {
  const isLoading = ref(false);
  const rules = ref<EarningRule[]>([]);
  const selectedTab = ref(0);

  const tabs = [
    { id: 'all', content: 'All' },
    { id: 'active', content: 'Active' },
    { id: 'inactive', content: 'Inactive' },
  ];

  const filteredRules = computed(() => {
    const currentTabId = tabs[selectedTab.value].id;
    
    if (currentTabId === 'active') {
      return rules.value.filter(r => r.is_active);
    }
    if (currentTabId === 'inactive') {
      return rules.value.filter(r => !r.is_active);
    }
    
    return rules.value;
  });

  const fetchRules = async () => {
    isLoading.value = true;
    try {
      rules.value = await EarningRuleService.getRules();
    } catch (error) {
      console.error(error);
    } finally {
      isLoading.value = false;
    }
  };

  const handleTabChange = (index: number) => {
    selectedTab.value = index;
  };

  const formatRewardValue = (rule: EarningRule) => {
    if (rule.type === 'percentage') {
      return `${rule.percentage_rate}% Cashback`;
    }
    return `${rule.fixed_amount} Points`;
  };

  onMounted(() => {
    fetchRules();
  });

  return {
    isLoading,
    tabs,
    selectedTab,
    filteredRules,
    handleTabChange,
    formatRewardValue,
    fetchRules
  };
}