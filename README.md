# Okafor Household Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Einju/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Einju/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

An original, fully functional household budget web application for the Okafor family (Amina & Chidi, kids Ada 8 and Obi 5) for November 2026. Built with vanilla HTML, CSS, and JavaScript with zero network dependencies or external frameworks.

## Features
- **Dashboard**: November 2026 financial summary, income ($5,400), spending ($4,215.60), savings transfers ($620), unassigned left ($564.40), budget health, and urgent bill alerts.
- **Transactions (Ledger)**: ~40 dated November 2026 entries summing exactly to category totals, with interactive add transaction form, category/type filters, search, and delete functionality.
- **Budgets**: Planned vs actual spending across 11 categories with editable planned budgets and save action.
- **Bills**: 14 bills (11 paid, 3 unpaid/overdue) with interactive "Mark Paid" that automatically adds transactions to the ledger.
- **Goals**: Emergency fund, holiday fund, and new laptop savings progress bars.
- **Reports**: 6-month historical spending (Jun–Nov), 6-month average, biggest category (Housing), SVG bar chart, SVG spending donut chart, Subscriptions audit ($86.95/mo, $1,043.40/yr), and 50/30/20 budget rule checker with adjustable target sliders.

## Running Locally
```bash
node serve.ts
# or
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Bounty: [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457)
