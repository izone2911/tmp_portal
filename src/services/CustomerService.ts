import { fetchFunction } from '@/services/fetch';
import type { Customer } from '@/types/Customer';
import type { Transaction } from '@/types/Transaction';

interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: any[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export const CustomerService = {
  async getCustomers(params: { page?: number; per_page?: number; search?: string; sort_by?: string; sort_order?: string }): Promise<PaginatedResponse<Customer>> {
    const response = await fetchFunction.get('/customers', {
      query: params
    });
    return response.data || response;
  },

  async getCustomer(id: number): Promise<Customer> {
    const response = await fetchFunction.get(`/customers/${id}`);
    
    if (response && response.data) {
      return response.data;
    }
    return response;
  },

  async updateCustomer(id: number, data: Partial<Customer>): Promise<Customer> {
    const response = await fetchFunction.put(`/customers/${id}`, {
      body: JSON.stringify(data)
    });
    return response.data || response;
  },

  async getCustomerTransactions(
    customerId: number, 
    params: { page?: number; per_page?: number; type?: string }
  ): Promise<PaginatedResponse<Transaction>> {
    const response = await fetchFunction.get(`/customers/${customerId}/transactions`, {
      query: params
    });
    return response.data || response;
  }
};