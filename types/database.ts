export type AccountType = 'cash' | 'checking' | 'savings' | 'credit' | 'loan' | 'mortgage' | 'brokerage' | 'crypto' | 'other';
export type TxnType = 'debit' | 'credit';
export type CategoryType = 'income' | 'expense' | 'transfer';

export interface Profile {
  id: string;
  full_name: string | null;
  created_at: string;
}

export interface Account {
  id: string;
  user_id: string;
  name: string;
  type: AccountType;
  currency: string;
  balance: number;
  created_at: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  type: CategoryType;
  icon: string | null;
  created_at: string;
}

export interface Budget {
  id: string;
  user_id: string;
  category_id: string;
  month: string; // YYYY-MM-DD format (first day of month)
  amount: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  account_id: string;
  category_id: string | null;
  posted_date: string; // YYYY-MM-DD format
  description: string | null;
  amount: number;
  txn_type: TxnType;
  currency: string;
  external_id: string | null;
  created_at: string;
}

export interface Holding {
  id: string;
  user_id: string;
  account_id: string;
  symbol: string;
  quantity: number;
  avg_cost: number | null;
  created_at: string;
}

export interface Price {
  id: number;
  symbol: string;
  price: number;
  priced_at: string; // YYYY-MM-DD format
}

export interface NetWorthSnapshot {
  id: number;
  user_id: string;
  as_of: string; // YYYY-MM-DD format
  net_worth: number;
  created_at: string;
}

// Extended types with relations
export interface TransactionWithDetails extends Transaction {
  account?: Account;
  category?: Category;
}

export interface BudgetWithCategory extends Budget {
  category?: Category;
}

export interface AccountWithBalance extends Account {
  transaction_count?: number;
}

export interface HoldingWithPrice extends Holding {
  current_price?: number;
  market_value?: number;
  gain_loss?: number;
}

// Supabase Database type
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
      };
      accounts: {
        Row: Account;
        Insert: Omit<Account, 'id' | 'created_at'>;
        Update: Partial<Omit<Account, 'id' | 'user_id' | 'created_at'>>;
      };
      categories: {
        Row: Category;
        Insert: Omit<Category, 'id' | 'created_at'>;
        Update: Partial<Omit<Category, 'id' | 'user_id' | 'created_at'>>;
      };
      budgets: {
        Row: Budget;
        Insert: Omit<Budget, 'id' | 'created_at'>;
        Update: Partial<Omit<Budget, 'id' | 'user_id' | 'created_at'>>;
      };
      transactions: {
        Row: Transaction;
        Insert: Omit<Transaction, 'id' | 'created_at'>;
        Update: Partial<Omit<Transaction, 'id' | 'user_id' | 'created_at'>>;
      };
      holdings: {
        Row: Holding;
        Insert: Omit<Holding, 'id' | 'created_at'>;
        Update: Partial<Omit<Holding, 'id' | 'user_id' | 'created_at'>>;
      };
      prices: {
        Row: Price;
        Insert: Omit<Price, 'id'>;
        Update: Partial<Omit<Price, 'id'>>;
      };
      net_worth_snapshots: {
        Row: NetWorthSnapshot;
        Insert: Omit<NetWorthSnapshot, 'id' | 'created_at'>;
        Update: Partial<Omit<NetWorthSnapshot, 'id' | 'user_id' | 'created_at'>>;
      };
    };
  };
}
