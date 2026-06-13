import { Component, effect, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { categoriesForType } from '../../../core/constants/transaction-categories';
import { Transaction, TransactionDraft, TransactionType } from '../../../core/models/transaction.model';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.scss',
})
export class TransactionForm {
  readonly transaction = input<Transaction | null>(null);
  readonly save = output<TransactionDraft>();
  readonly cancelEdit = output<void>();

  readonly form = new FormBuilder().nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    amount: [0, [Validators.required, Validators.min(1)]],
    type: ['expense' as TransactionType, Validators.required],
    category: ['Food', Validators.required],
    date: [new Date().toISOString().slice(0, 10), Validators.required],
    note: [''],
  });

  readonly categories = categoriesForType;

  constructor() {
    this.form.controls.type.valueChanges.subscribe((type) => {
      this.form.controls.category.setValue(categoriesForType(type)[0]);
    });

    effect(() => {
      const transaction = this.transaction();

      if (transaction) {
        this.form.patchValue(transaction);
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save.emit(this.form.getRawValue());

    if (!this.transaction()) {
      this.form.reset({
        title: '',
        amount: 0,
        type: 'expense',
        category: 'Food',
        date: new Date().toISOString().slice(0, 10),
        note: '',
      });
    }
  }

  cancel(): void {
    this.cancelEdit.emit();
    this.form.reset({
      title: '',
      amount: 0,
      type: 'expense',
      category: 'Food',
      date: new Date().toISOString().slice(0, 10),
      note: '',
    });
  }
}
