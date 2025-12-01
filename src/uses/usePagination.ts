import { ref, computed } from 'vue';

export function usePagination(defaultLimit = 20) {
  const page = ref(1);
  const limit = ref(defaultLimit);
  const total = ref(0);

  const totalPages = computed(() => Math.ceil(total.value / limit.value));

  const hasNext = computed(() => page.value < totalPages.value);
  const hasPrevious = computed(() => page.value > 1);

  const onNext = () => {
    if (hasNext.value) {
      page.value++;
    }
  };

  const onPrevious = () => {
    if (hasPrevious.value) {
      page.value--;
    }
  };

  const resetPage = () => {
    page.value = 1;
  };

  const pagination = computed(() => ({
    hasNext: hasNext.value,
    hasPrevious: hasPrevious.value,
    onNext,
    onPrevious,
  }));

  return {
    page,
    limit,
    total,
    pagination,
    resetPage,
  };
}