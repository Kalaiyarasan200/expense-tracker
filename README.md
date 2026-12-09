# Expense Tracker

A lightweight command-line expense tracker built with TypeScript and Node.js. Expenses are validated, assigned a UUID, and persisted locally to a JSON file.

## Features

- **Add expenses** with amount, category, description, and an optional date (defaults to today in local time)
- **List expenses** sorted newest-first, with optional filtering by month (`YYYY-MM`) and category
- **Delete expenses** by full UUID or unique ID prefix
- **Monthly summary** showing spending totals broken down by category and a grand total
- **Local JSON storage** in `data/expenses.json` (no external database required)

## Project Structure

```text
expense-tracker/
├── data/
│   └── expenses.json       # Local JSON data store
├── src/
│   ├── index.ts            # CLI entrypoint and command routing
│   ├── expenseService.ts   # Business logic, validation, and aggregation
│   ├── store.ts            # File-system load/save helpers
│   ├── types.ts            # TypeScript interfaces and category constants
│   └── utils.ts            # Date validation, local date, and currency formatting
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- npm

## Installation

```bash
npm install
```

## Usage

Run commands in development using `tsx` via `npm run dev --`:

```bash
npm run dev -- <command> [options]
```

### Commands

| Command | Description |
| --- | --- |
| `add <amount> <category> <description...> [--date YYYY-MM-DD]` | Record a new expense (defaults `--date` to today) |
| `list [--month YYYY-MM] [--category <category>]` | List expenses with optional month and category filters |
| `delete <id-or-prefix>` | Remove an expense by its full ID or unique ID prefix |
| `summary [YYYY-MM]` | Show category totals for a month (defaults to current month) |
| `help` | Display usage instructions and available categories |

### Categories

`food`, `transport`, `housing`, `entertainment`, `health`, `shopping`, `other`

### Examples

```bash
# Add an expense for today
npm run dev -- add 12.50 food Lunch with team

# Add an expense with a specific date
npm run dev -- add 45.00 transport Train ticket --date 2026-12-01

# List all expenses for a specific month
npm run dev -- list --month 2026-12

# List expenses filtered by category and month
npm run dev -- list --month 2026-12 --category food

# View the monthly spending summary
npm run dev -- summary 2026-12

# Delete an expense using its 8-character ID prefix
npm run dev -- delete 3f2a1b9c
```

## Scripts

- `npm run dev -- <args>` — Run the CLI directly with `tsx` (`src/index.ts`)
- `npm run build` — Compile TypeScript with `tsc`
- `npm start` — Run the compiled output (`dist/index.js`)
