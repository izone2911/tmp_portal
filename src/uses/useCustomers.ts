import { ref, computed, watch } from 'vue';
import { CustomerService } from '@/services/CustomerService';
import { useRequest } from '@/uses/useRequest';
import { usePagination } from '@/uses/usePagination';

export function useCustomers() {
  const queryValue = ref('');

  const { 
    page, 
    limit, 
    total,
    pagination,
    resetPage 
  } = usePagination(10);

  const fetcher = async () => {
    const response = await CustomerService.getCustomers({
      page: page.value,
      per_page: limit.value,
      search: queryValue.value
    });
    
    total.value = response.total; 
    
    return response.data;
  };

  const { 
    data: customersData, 
    loading: isLoading 
  } = useRequest(fetcher, {
    autoFetch: true,
    watch: [page, queryValue]
  });

  watch(queryValue, () => {
    resetPage();
  });

  return {
    isLoading,
    queryValue,
    customers: computed(() => customersData.value || []),
    pagination
  };
}