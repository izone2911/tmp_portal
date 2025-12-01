export type EarningRuleEvent = 'order_cashback' | 'birthday' | 'first_login' | 'custom';
export type EarningRuleType = 'fixed' | 'percentage';

export interface EarningRule {
  id: number;
  user_id: number;
  name: string;
  event: EarningRuleEvent;
  is_active: boolean;
  type: EarningRuleType;
  fixed_amount: number | null;
  percentage_rate: number | null;
  minimum_order_amount: number | null;
  maximum_credit_per_event: number | null;
  applicable_products: any | null;
  usage_limit_per_customer: number | null;
  total_usage_limit: number | null;
  times_used: number;
  valid_from: string | null; 
  valid_until: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export type NewEarningRule = Omit<EarningRule,
  | 'id'
  | 'user_id'
  | 'times_used'
  | 'created_at'
  | 'updated_at'
  | 'deleted_at'
>;