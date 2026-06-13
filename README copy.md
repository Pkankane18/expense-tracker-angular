# Expense Tracker

Expense Tracker is a small Angular portfolio project for managing income, expenses, categories, and monthly cash flow. It is intentionally scoped as a polished beginner-to-intermediate Angular app: simple enough to understand quickly, but complete enough to discuss architecture, forms, state, persistence, and responsive UI in an interview.

## Features

- Add income and expense transactions.
- Edit and delete existing entries.
- Categorize transactions by type.
- Filter the ledger by type, category, and month.
- View total income, total expenses, current balance, transaction count, and top spending category.
- Persist data in browser LocalStorage.
- Responsive dashboard layout for desktop and mobile.
- Typed models, standalone components, and reactive forms.

## Tech Stack

- Angular 20
- TypeScript
- SCSS
- Standalone components
- Angular signals and computed state
- Reactive Forms
- LocalStorage persistence

## Folder Architecture

```txt
src/app/
  core/
    constants/
    models/
    services/
  features/
    dashboard/
    transactions/
  shared/
    components/
    pipes/
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm start
```

Open `http://localhost:4200/` in the browser.

Build the project:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Portfolio Talking Points

- Uses a feature-based Angular architecture instead of placing all code in the root app component.
- Demonstrates standalone components, reactive forms, signals, computed summaries, and typed domain models.
- Keeps transaction state and LocalStorage persistence inside a service.
- Includes reusable shared UI through a stat card component and currency pipe.
- Shows practical UI states such as filters, edit mode, validation messages, and empty results.

## Future Improvements

- Add CSV import and export.
- Add charts for monthly spending trends.
- Add budget limits per category.
- Add route-based transaction detail pages.
- Add unit tests for the transaction service calculations.
