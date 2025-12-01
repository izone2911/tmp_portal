import { ref, onMounted, watch, type Ref } from 'vue';

interface UseRequestOptions {
  autoFetch?: boolean;
  watch?: Ref<any>[];
}

export function useRequest<T>(
  fetcher: () => Promise<T>, 
  options: UseRequestOptions = {}
) {
  const { autoFetch = true, watch: watchParams } = options;

  const data = ref<T | null>(null);
  const error = ref<any>(null);
  const loading = ref(false);

  const fetchData = async () => {
    loading.value = true;
    error.value = null;

    try {
      const res = await fetcher();
      data.value = res; 
    } catch (err: any) {
      console.error('Request Failed:', err);
      error.value = err.response?.data?.message || err.message || 'Unknown error';
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    if (autoFetch) {
      fetchData();
    }
  });

  if (watchParams && watchParams.length > 0) {
    watch(watchParams, () => {
      fetchData();
    });
  }

  return { 
    data, 
    error, 
    loading, 
    refetch: fetchData
  }; 
}