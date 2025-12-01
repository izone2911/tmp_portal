import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { EarningRule } from '@/types/EarningRule';
import { EarningRuleService } from '@/services/EarningRuleService';

export function useEarningRuleDetail() {
  const route = useRoute();
  const router = useRouter();
  
  const rule = ref<Partial<EarningRule>>({});
  const isLoading = ref(true);
  const isSaving = ref(false);
  
  const ruleId = Number(route.params.id);

  const fetchRule = async () => {
    if (isNaN(ruleId)) {
      isLoading.value = false;
      return;
    }
    try {
      isLoading.value = true;
      const data = await EarningRuleService.getEarningRule(ruleId);
      if (data) {
        rule.value = data;
      }
    } catch (e) {
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  const saveRule = async () => {
    if (isSaving.value || !rule.value) return;
    
    try {
      isSaving.value = true;
      await EarningRuleService.updateEarningRule(ruleId, rule.value);
      router.push('/program/earning-program');
    } catch (e) {
      console.error(e);
    } finally {
      isSaving.value = false;
    }
  };

  onMounted(fetchRule);

  return {
    rule,
    isLoading,
    isSaving,
    saveRule
  };
}