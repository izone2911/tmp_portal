export type CustomerGender = 'male' | 'female' | 'other' | 'prefer_not_to_say';


export interface Customer {
  id: number;
  user_id: number;
  shopify_customer_id: number;
  name: string | null;
  email: string | null;
  phone: string | null;
  gender: CustomerGender | null;
  date_of_birth: string | null;
  store_credit_balance: number;
  total_earned: number;
  first_login_rewarded: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}