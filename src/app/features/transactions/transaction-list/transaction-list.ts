import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Transaction } from '../../../core/models/transaction.model';
import { CurrencyInrPipe } from '../../../shared/pipes/currency-inr.pipe';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [DatePipe, CurrencyInrPipe],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.scss',
})
export class TransactionList {
  readonly transactions = input.required<Transaction[]>();
  readonly edit = output<Transaction>();
  readonly delete = output<string>();
}
