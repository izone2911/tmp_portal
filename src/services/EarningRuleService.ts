import { fetchFunction } from '@/utils/fetch';
import type { EarningRule } from '@/types/EarningRule';

export const EarningRuleService = {
  async getEarningRules(): Promise<EarningRule[]> {
    const response = await fetchFunction.get('/earning-rules');
    return response.data || response;
  },

  async getEarningRule(id: number): Promise<EarningRule> {
    const response = await fetchFunction.get(`/earning-rules/${id}`);
    return response.data || response;
  },

  async updateEarningRule(id: number, data: Partial<EarningRule>): Promise<EarningRule> {
    const response = await fetchFunction.put(`/earning-rules/${id}`, {
      body: JSON.stringify(data)
    });
    return response.data || response;
  }
};