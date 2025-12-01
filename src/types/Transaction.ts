export type TransactionType = 'earn' | 'redeem' | 'adjustment' | 'expire' | 'refund';
export type TransactionStatus = 'pending' | 'completed' | 'failed';
export type TransactionSource = 'first_login' | 'cashback' | 'birthday' | 'reward_redemption' | 'order_refund' | 'custom_rule';


export interface Transaction {
  id: number;
  user_id: number;
  customer_id: number;
  earning_rule_id: number | null;
  order_id: number | null;
  shopify_transaction_id: string | null;
  type: TransactionType;
  source: TransactionSource;
  amount: number;
  description: string | null;
  status: TransactionStatus;
  processed_at: string | null; 
  created_at: string;
  updated_at: string;
  
  //Join
  // email_user: string;
  // name_earning_rule: string | null; 
}