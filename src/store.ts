import fs from "fs";
import path from "path";
import { Expense } from "./types";

const DATA_DIR = path.resolve(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "expenses.json");

export function loadExpenses(): Expense[] {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Expense[];
}

export function saveExpenses(expenses: Expense[]): void {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2), "utf-8");
}