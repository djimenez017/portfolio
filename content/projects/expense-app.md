---
title: Expense App
slug: expense-app
order: 1
image: expenses.gif
url: "https://expenses.jimenez.tech/"
github: "https://github.com/djimenez017/expenseapp-fe"
summary: A paycheck-first budgeting app that shows how bills, subscriptions, debt payments, and everyday purchases affect each check. Users can organize expenses, track spending, and see what remains before the next payday.
tech:
  - Next.js
  - React
  - Supabase
  - Tailwind CSS
  - PostgreSQL
---

ExpenseApp turns recurring expenses and daily spending into a practical view of the current and upcoming paychecks. Instead of showing only a monthly total, it helps users understand what each check needs to cover and how much money will remain afterward.

## **What it does**

- Supports weekly, biweekly, twice-monthly, and monthly pay schedules.
- Organizes bills, subscriptions, loans, and credit cards by due date and frequency.
- Calculates which expenses belong to the current and upcoming pay periods.
- Tracks everyday purchases separately and groups them by custom tags.
- Shows estimated money remaining by paycheck, month, and year.
- Displays spending trends, expense breakdowns, loan balances, and credit utilization.
- Lets users filter expenses and purchases by tag or schedule.

## **How it's built**

The interface is built with `Next.js`, `React`, and `Tailwind CSS`. Reusable calculation utilities convert different billing and pay frequencies into consistent paycheck, monthly, and yearly summaries.

`Supabase` provides email and password authentication along with the PostgreSQL database. Row-level security policies scope profiles, expenses, paychecks, purchases, and tags to the signed-in user. Versioned SQL migrations define the schema, ownership policies, fixed-precision currency fields, and validation limits.

### **Paycheck-based calculations**

The budgeting logic determines pay-period boundaries for each supported schedule, assigns recurring charges to the appropriate check, includes purchases made during that period, and projects the amount left over. Loan and credit-card balances are also carried into future calculations so projections do not schedule payments beyond the remaining balance.
