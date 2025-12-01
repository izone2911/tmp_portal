import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { CustomerService } from '@/services/CustomerService'
import type { Transaction } from '@/types/Transaction'
import type { Customer } from '@/types/Customer'

export function useCustomerTransactions() {
  const route = useRoute()
  const customerId = Number(route.params.customerId) // Lấy ID từ URL

  const transactions = ref<Transaction[]>([])
  const customer = ref<Customer | null>(null) // Để hiển thị thông tin khách hàng ở sidebar
  const isLoading = ref(false)

  // Pagination State
  const page = ref(1)
  const perPage = ref(10)
  const total = ref(0)

  // Tính toán logic Next/Prev dựa trên dữ liệu thật từ Server
  const hasNext = computed(() => page.value * perPage.value < total.value)
  const hasPrevious = computed(() => page.value > 1)

  const fetchData = async () => {
    if (isNaN(customerId)) return

    isLoading.value = true
    try {
      // Gọi song song: Lấy info khách hàng + Lấy list transaction
      const [customerRes, txRes] = await Promise.all([
        CustomerService.getCustomer(customerId),
        CustomerService.getCustomerTransactions(customerId, {
          page: page.value,
          per_page: perPage.value
        })
      ])

      customer.value = customerRes
      transactions.value = txRes.data
      total.value = txRes.total // Cập nhật tổng số để tính hasNext
      
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      isLoading.value = false
    }
  }

  // Actions chuyển trang
  const onNext = () => {
    if (hasNext.value) page.value++
  }

  const onPrevious = () => {
    if (hasPrevious.value) page.value--
  }

  // Tự động gọi lại API khi số trang thay đổi
  watch(page, () => {
    fetchData()
  })

  // Gọi lần đầu
  onMounted(() => {
    fetchData()
  })

  return {
    customerId,
    customer,
    transactions,
    isLoading,
    // Pagination props cho Table
    pagination: computed(() => ({
      hasNext: hasNext.value,
      hasPrevious: hasPrevious.value,
      onNext,
      onPrevious
    }))
  }
}