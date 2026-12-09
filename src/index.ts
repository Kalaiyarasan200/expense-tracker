#!/usr/bin/env node
import { ExpenseService } from "./expenseService";
import { Category, CATEGORIES } from "./types";
import { currentMonth, formatMoney } from "./utils";

const service = new ExpenseService();
const [command, ...args] = process.argv.slice(2);

function getFlag(name: string): string | undefined {
    const idx = args.indexOf(`--${name}`);
    return idx === -1 ? undefined : args[idx + 1];
}

function printHelp(): void {
    console.log(`
Expense Tracker

Usages:
  add <amount> <category> <description...> [--date YYYY-MM-DD]
  list [--month YYYY-MM] [--category <category>]
  delete <id-or-prefix>
  summary [YYYY-MM]
  help

Categories: ${CATEGORIES.join(", ")}

Examples:
  npm run dev -- add 12.50 food Lunch with team
  npm run dev -- list --month 2026-12
  npm run dev -- summary 2026-12
  npm run dev -- delete 3f2a1b9c
`);
}

function run(): void {
    switch (command) {
        case "add": {
            const dateFlagIdx = args.indexOf("--date");
            const positional = dateFlagIdx === -1 ? args : args.slice(0, dateFlagIdx);
            const [amountStr, category, ...descWords] = positional;

            const expense = service.add({
                amount: Number(amountStr),
                category: category as Category,
                description: descWords.join(" "),
                date: getFlag("date"),
            });

            console.log(
                `Added: ${expense.description} ${formatMoney(expense.amount)} ` +
                `[${expense.category}] on ${expense.date} (id ${expense.id.slice(0, 8)})`
            );
            break;
        }

        case "list": {
            const expenses = service.list({
                month: getFlag("month"),
                category: getFlag("category") as Category | undefined,
            });

            if (expenses.length === 0) {
                console.log("No expenses found.");
                break;
            }

            for (const e of expenses) {
                console.log(
                    `${e.date}  ${e.id.slice(0, 8)}  ${e.category.padEnd(13)} ` +
                    `${formatMoney(e.amount).padStart(10)}  ${e.description}`
                );
            }

            const total = expenses.reduce((sum, e) => sum + e.amount, 0);
            console.log(`\nTotal: ${formatMoney(total)}`);
            break;
        }

        case "delete": {
            const [idPrefix] = args;
            if (!idPrefix) throw new Error("Please provide an expense ID or prefix.");

            const removed = service.remove(idPrefix);
            if (!removed) {
                console.log(`No expense found with ID starting with "${idPrefix}".`);
            } else {
                console.log(`Deleted: ${removed.description} (${formatMoney(removed.amount)})`);
            }
            break;
        }

        case "summary": {
            const month = args[0] ?? currentMonth();
            const totals = service.totalsByCategory(month);

            console.log(`Summary for ${month}:`);
            let grandTotal = 0;
            for (const category of CATEGORIES) {
                const amount = totals[category];
                if (amount === 0) continue;
                grandTotal += amount;
                console.log(`  ${category.padEnd(13)} ${formatMoney(amount).padStart(10)}`);
            }

            if (grandTotal === 0) {
                console.log("  No expenses recorded.");
            } else {
                console.log(`  ${"-".repeat(24)}`);
                console.log(`  ${"Total".padEnd(13)} ${formatMoney(grandTotal).padStart(10)}`);
            }
            break;
        }

        case "help":
        case undefined:
            printHelp();
            break;

        default:
            console.error(`Unknown command: "${command}"`);
            printHelp();
            process.exitCode = 1;
    }
}

try {
    run();
} catch (err) {
    console.error(`Error: ${(err as Error).message}`);
    process.exitCode = 1;
}