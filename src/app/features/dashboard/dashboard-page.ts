import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Transaction, TransactionDraft } from '../../core/models/transaction.model';
import { getSignedAmount, TransactionService } from '../../core/services/transaction.service';
import { CurrencyInrPipe } from '../../shared/pipes/currency-inr.pipe';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { TransactionForm } from '../transactions/transaction-form/transaction-form';
import { TransactionList } from '../transactions/transaction-list/transaction-list';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, CurrencyInrPipe, StatCard, TransactionForm, TransactionList],
  templateUrl: './dashboard-page.html',
  styleUrls: ['./dashboard-page.scss'],
})
export class DashboardPage {
  private readonly transactionService = inject(TransactionService);

  readonly transactions = this.transactionService.transactions;
  readonly filteredTransactions = this.transactionService.filteredTransactions;
  readonly filters = this.transactionService.filters;
  readonly categories = this.transactionService.availableCategories;
  readonly months = this.transactionService.availableMonths;
  readonly editingTransaction = signal<Transaction | null>(null);

  readonly totalIncome = computed(() =>
    this.transactions()
      .filter((transaction) => transaction.type === 'income')
      .reduce((total, transaction) => total + transaction.amount, 0),
  );

  readonly totalExpense = computed(() =>
    this.transactions()
      .filter((transaction) => transaction.type === 'expense')
      .reduce((total, transaction) => total + transaction.amount, 0),
  );

  readonly balance = computed(() =>
    this.transactions().reduce(
      (total, transaction) => total + getSignedAmount(transaction.type, transaction.amount),
      0,
    ),
  );

  readonly topExpenseCategory = computed(() => {
    const totals = new Map<string, number>();

    this.transactions()
      .filter((transaction) => transaction.type === 'expense')
      .forEach((transaction) => {
        totals.set(
          transaction.category,
          (totals.get(transaction.category) ?? 0) + transaction.amount,
        );
      });

    const [category, amount] =
      Array.from(totals.entries()).sort((first, second) => second[1] - first[1])[0] ?? [];

    return category ? `${category} - ${amount}` : 'No expenses yet';
  });

  // Charts removed: chartData and categoryBreakdown omitted

  saveTransaction(draft: TransactionDraft): void {
    const editingTransaction = this.editingTransaction();

    if (editingTransaction) {
      this.transactionService.updateTransaction(editingTransaction.id, draft);
      this.editingTransaction.set(null);
      return;
    }

    this.transactionService.addTransaction(draft);
  }

  editTransaction(transaction: Transaction): void {
    this.editingTransaction.set(transaction);
  }

  cancelEdit(): void {
    this.editingTransaction.set(null);
  }

  deleteTransaction(id: string): void {
    this.transactionService.deleteTransaction(id);

    if (this.editingTransaction()?.id === id) {
      this.editingTransaction.set(null);
    }
  }

  updateTypeFilter(value: string): void {
    this.transactionService.setFilters({ type: value as 'all' | 'income' | 'expense' });
  }

  updateCategoryFilter(value: string): void {
    this.transactionService.setFilters({ category: value });
  }

  updateMonthFilter(value: string): void {
    this.transactionService.setFilters({ month: value });
  }

  resetFilters(): void {
    this.transactionService.resetFilters();
  }
}
