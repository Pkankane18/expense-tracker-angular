import { TransactionService } from './transaction.service';

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(() => {
    localStorage.removeItem('expense-tracker.transactions');
    service = new TransactionService();
  });

  it('initializes with starter transactions', () => {
    const list = service.transactions();
    expect(list.length).toBeGreaterThan(0);
  });

  it('adds a transaction', () => {
    const before = service.transactions().length;
    service.addTransaction({
      title: 'Test',
      amount: 100,
      type: 'income',
      category: 'Other',
      date: new Date().toISOString().slice(0, 10),
    });
    expect(service.transactions().length).toBe(before + 1);
  });

  it('updates a transaction', () => {
    const tx = service.transactions()[0];
    service.updateTransaction(tx.id, { title: 'Updated Title', amount: tx.amount });
    const updated = service.getById(tx.id);
    expect(updated?.title).toBe('Updated Title');
  });

  it('deletes a transaction', () => {
    const tx = service.transactions()[0];
    const before = service.transactions().length;
    service.deleteTransaction(tx.id);
    expect(service.transactions().length).toBe(before - 1);
  });
});
