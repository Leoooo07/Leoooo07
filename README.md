![Offline finance tools for invoice matching, ageing and bank reconciliation](./finance-tools.svg)

## Pick a task

Each project works in a browser from a single HTML file. Try the fictional example first. Your CSV data stays on your device.

| Project | What it helps you do | Try it | Changes |
| --- | --- | --- | --- |
| [PaisePair](https://github.com/Leoooo07/PaisePair) | Match invoices to payments and export ambiguous entries for review. | [ZIP](https://github.com/Leoooo07/PaisePair/archive/refs/heads/main.zip) | [Commits](https://github.com/Leoooo07/PaisePair/commits/main/) |
| [DueLens](https://github.com/Leoooo07/DueLens) | Group open balances by customer and days overdue to plan follow-ups. | [ZIP](https://github.com/Leoooo07/DueLens/archive/refs/heads/main.zip) | [Commits](https://github.com/Leoooo07/DueLens/commits/main/) |
| [StatementCheck](https://github.com/Leoooo07/StatementCheck) | Trace a balance gap to a bank entry and review repeated references. | [ZIP](https://github.com/Leoooo07/StatementCheck/archive/refs/heads/main.zip) | [Commits](https://github.com/Leoooo07/StatementCheck/commits/main/) |

**To get started**, extract a ZIP and open the HTML file named after the project. Use the example CSV as a template for your own data.

## Three checks you can reproduce

- **PaisePair** — Search for `Banyan` under **Review**. Two payments compete for one invoice. Export the three rows to see why they need a decision.
- **DueLens** — Select **All overdue** and **Customers**. North Kite has three overdue invoices totalling ₹48,100.
- **StatementCheck** — Choose **Balance gap**. The recorded balance on record 4 is ₹25 below the expected amount. The next row reconciles.

## Contribute

Report problems in the relevant repository using fictional data. Include the expected result, actual result and settings so someone else can reproduce the issue. Please keep real statements, invoices and customer information private.

All three tools use the MIT license. Development and maintenance include AI assistance. Run `node --test test.cjs` in each project with Node.js 24 or newer to check the logic and interface controls.
