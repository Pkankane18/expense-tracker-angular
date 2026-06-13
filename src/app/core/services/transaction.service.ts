import { Injectable, computed, signal } from '@angular/core';
import {
  Transaction,
  TransactionDraft,
  TransactionFilters,
  TransactionType,
} from '../models/transaction.model';

const STORAGE_KEY = 'expense-tracker.transactions';

const STARTER_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Monthly salary',
    amount: 72000,
    type: 'income',
    category: 'Salary',
    date: new Date().toISOString().slice(0, 10),
    note: 'Primary income',
  },
  {
    id: 'tx-2',
    title: 'Grocery run',
    amount: 3400,
    type: 'expense',
    category: 'Food',
    date: new Date().toISOString().slice(0, 10),
    note: 'Weekly essentials',
  },
  {
    id: 'tx-3',
    title: 'Metro card recharge',
    amount: 900,
    type: 'expense',
    category: 'Transport',
    date: new Date().toISOString().slice(0, 10),
  },
];

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly transactionsState = signal<Transaction[]>(this.loadTransactions());
  private readonly filtersState = signal<TransactionFilters>({
    type: 'all',
    category: 'all',
    month: 'all',
  });

  readonly transactions = this.transactionsState.asReadonly();
  readonly filters = this.filtersState.asReadonly();

  readonly filteredTransactions = computed(() => {
    const filters = this.filtersState();

    return this.transactionsState()
      .filter((transaction) => filters.type === 'all' || transaction.type === filters.type)
      .filter(
        (transaction) => filters.category === 'all' || transaction.category === filters.category,
      )
      .filter((transaction) => filters.month === 'all' || transaction.date.startsWith(filters.month))
      .sort((first, second) => second.date.localeCompare(first.date));
  });

  readonly availableCategories = computed(() => {
    const categories = new Set(this.transactionsState().map((transaction) => transaction.category));
    return Array.from(categories).sort((first, second) => first.localeCompare(second));
  });

  readonly availableMonths = computed(() => {
    const months = new Set(this.transactionsState().map((transaction) => transaction.date.slice(0, 7)));
    return Array.from(months).sort((first, second) => second.localeCompare(first));
  });

  addTransaction(draft: TransactionDraft): void {
    const transaction: Transaction = {
      ...draft,
      id: crypto.randomUUID(),
      amount: Number(draft.amount),
      note: draft.note?.trim() || undefined,
    };

    this.setTransactions([transaction, ...this.transactionsState()]);
  }

  updateTransaction(id: string, draft: TransactionDraft): void {
    const updatedTransactions = this.transactionsState().map((transaction) =>
      transaction.id === id
        ? {
            ...transaction,
            ...draft,
            amount: Number(draft.amount),
            note: draft.note?.trim() || undefined,
          }
        : transaction,
    );

    this.setTransactions(updatedTransactions);
  }

  deleteTransaction(id: string): void {
    this.setTransactions(this.transactionsState().filter((transaction) => transaction.id !== id));
  }

  setFilters(filters: Partial<TransactionFilters>): void {
    this.filtersState.update((current) => ({ ...current, ...filters }));
  }

  resetFilters(): void {
    this.filtersState.set({ type: 'all', category: 'all', month: 'all' });
  }

  getById(id: string): Transaction | undefined {
    return this.transactionsState().find((transaction) => transaction.id === id);
  }

  private setTransactions(transactions: Transaction[]): void {
    this.transactionsState.set(transactions);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }

  private loadTransactions(): Transaction[] {
    try {
      const storedTransactions = localStorage.getItem(STORAGE_KEY);
      return storedTransactions ? JSON.parse(storedTransactions) : STARTER_TRANSACTIONS;
    } catch {
      return STARTER_TRANSACTIONS;
    }
  }
}

export function getSignedAmount(type: TransactionType, amount: number): number {
  return type === 'income' ? amount : -amount;
}
