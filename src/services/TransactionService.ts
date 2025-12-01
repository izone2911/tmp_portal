import type { Transaction } from '@/types/Transaction';

const mockTransactions: Transaction[] = [
  {
    id: 1,
    user_id: 123,
    customer_id: 1001,
    earning_rule_id: 1,
    order_id: null,
    shopify_transaction_id: null,
    type: 'earn',
    source: 'first_login',
    amount: 10,
    description: 'Customer created an account',
    status: 'completed',
    processed_at: '2025-11-16T10:00:00Z',
    created_at: '2025-11-16T10:00:00Z',
    updated_at: '2025-11-16T10:00:00Z',

    email_user: 'customer1@example.com',
    name_earning_rule: 'First login',
  },
  {
    id: 2,
    user_id: 123,
    customer_id: 1002,
    earning_rule_id: null,
    order_id: null,
    shopify_transaction_id: 'sh_123',
    type: 'earn',
    source: 'reward_redemption',
    amount: 10,
    description: 'Redeemed $5 coupon',
    status: 'completed',
    processed_at: '2025-11-15T14:30:00Z',
    created_at: '2025-11-15T14:30:00Z',
    updated_at: '2025-11-15T14:30:00Z',

    email_user: 'customer2@example.com',
    name_earning_rule: 'First login',
  },
  {
    id: 3,
    user_id: 123,
    customer_id: 1001,
    earning_rule_id: 2,
    order_id: 9001,
    shopify_transaction_id: null,
    type: 'earn',
    source: 'cashback',
    amount: 50,
    description: 'Cashback for order #9001',
    status: 'completed',
    processed_at: '2025-11-14T09:00:00Z',
    created_at: '2025-11-14T09:00:00Z',
    updated_at: '2025-11-14T09:00:00Z',

    email_user: 'customer1@example.com',
    name_earning_rule: 'Cashback',
  },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const TransactionService = {
  async getTransactions(): Promise<Transaction[]> {
    await sleep(100);
    console.log('Fetched mock transactions');
    return Promise.resolve(mockTransactions);
  },

  async getTransactionsByCustomerId(customerId: number): Promise<Transaction[]> {
    await sleep(100);
    const filtered = mockTransactions.filter(tx => tx.customer_id === customerId);
    return Promise.resolve(filtered);
  }
};