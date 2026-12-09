import { randomUUID } from "crypto";
import { loadExpenses, saveExpenses } from "./store";
import {
    Category,
    CATEGORIES,
    Expense,
    ExpenseFilter,
    NewExpenseInput,
} from "./types";
import { isValidDate, localDate } from "./utils";

export class ExpenseService {
    private expenses: Expense[];

    constructor() {
        this.expenses = loadExpenses();
    }

    add(input: NewExpenseInput): Expense {
        const description = input.description.trim();
        if (!description) {
            throw new Error("Description cannot be empty.");
        }
        if (!Number.isFinite(input.amount) || input.amount <= 0) {
            throw new Error("Amount must be a positive number.");
        }
        if (!CATEGORIES.includes(input.category)) {
            throw new Error(`Invalid category. Use one of: ${CATEGORIES.join(", ")}`);
        }

        const date = input.date ?? localDate();
        if (!isValidDate(date)) {
            throw new Error("Date must be a valid date in YYYY-MM-DD format.");
        }

        const expense: Expense = {
            id: randomUUID(),
            description,
            amount: Math.round(input.amount * 100) / 100,
            category: input.category,
            date,
        };

        this.expenses.push(expense);
        this.persist();
        return expense;
    }

    list(filter: ExpenseFilter = {}): Expense[] {
        return this.expenses
            .filter((e) => !filter.category || e.category === filter.category)
            .filter((e) => !filter.month || e.date.startsWith(filter.month))
            .sort((a, b) => b.date.localeCompare(a.date));
    }

    /** Removes an expense by full ID or unique ID prefix. */
    remove(idPrefix: string): Expense | undefined {
        const matches = this.expenses.filter((e) => e.id.startsWith(idPrefix));

        if (matches.length === 0) return undefined;
        if (matches.length > 1) {
            throw new Error(`ID prefix "${idPrefix}" matches ${matches.length} expenses. Be more specific.`);
        }

        const [target] = matches;
        this.expenses = this.expenses.filter((e) => e.id !== target.id);
        this.persist();
        return target;
    }

    totalsByCategory(month?: string): Record<Category, number> {
        const totals = Object.fromEntries(CATEGORIES.map((c) => [c, 0])) as Record<Category, number>;
        for (const expense of this.list({ month })) {
            totals[expense.category] += expense.amount;
        }
        return totals;
    }

    private persist(): void {
        saveExpenses(this.expenses);
    }
}