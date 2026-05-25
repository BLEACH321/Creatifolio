const TRANSACTIONS_KEY = "ss_creatives_transactions";

export type TransactionStatus = 'pending' | 'approved' | 'rejected';

export interface Transaction {
  id: string;
  userId?: string;
  userEmail?: string;
  plan: string;
  utr: string;
  status: TransactionStatus;
  createdAt: string;
  acknowledged?: boolean;
}

export function getTransactions(): Transaction[] {
  if (typeof window === "undefined") return [];
  try {
    const listStr = window.localStorage.getItem(TRANSACTIONS_KEY);
    return listStr ? JSON.parse(listStr) : [];
  } catch (e) {
    return [];
  }
}

export function saveTransactions(transactions: Transaction[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
}

export function addTransaction(utr: string, plan: string, userEmail?: string, userId?: string): Transaction {
  const transactions = getTransactions();
  const newTransaction: Transaction = {
    id: `txn-${Date.now()}`,
    userId,
    userEmail,
    plan,
    utr,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  transactions.push(newTransaction);
  saveTransactions(transactions);
  return newTransaction;
}

export function updateTransactionStatus(id: string, status: TransactionStatus): Transaction | null {
  const transactions = getTransactions();
  const idx = transactions.findIndex(t => t.id === id);
  if (idx !== -1) {
    transactions[idx].status = status;
    saveTransactions(transactions);
    
    // If approved, optionally simulate updating user's plan in localStorage directly
    // This connects the mock backend to the local UI state.
    if (status === 'approved') {
      window.localStorage.setItem('ss_creatives_plan', transactions[idx].plan);
    }
    
    return transactions[idx];
  }
  return null;
}

export function getUserTransactionForPlan(plan: string, userEmail?: string): Transaction | null {
  const transactions = getTransactions();
  // Reverse to get latest first
  const match = transactions.reverse().find(t => t.plan === plan && (!userEmail || t.userEmail === userEmail));
  return match || null;
}

export function getUnacknowledgedApprovedTransactions(userEmail?: string): Transaction[] {
  const transactions = getTransactions();
  return transactions.filter(t => t.status === 'approved' && !t.acknowledged && (!userEmail || t.userEmail === userEmail));
}

export function acknowledgeTransaction(id: string) {
  const transactions = getTransactions();
  const idx = transactions.findIndex(t => t.id === id);
  if (idx !== -1) {
    transactions[idx].acknowledged = true;
    saveTransactions(transactions);
  }
}
