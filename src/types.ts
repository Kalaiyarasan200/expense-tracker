export const CATEGORIES = [
    "food",
    "transport",
    "housing",
    "entertainment",
    "health",
    "shopping",
    "other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
    id: string;
    description: string;
    amount: number;
    category: Category;
    date: string; // YYYY-MM-DD
}

export interface NewExpenseInput {
    description: string;
    amount: number;
    category: Category;
    date?: string; // YYYY-MM-DD, defaults to today
}

export interface ExpenseFilter {
    category?: Category;
    month?: string; // YYYY-MM
}