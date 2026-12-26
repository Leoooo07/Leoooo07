![Offline finance tools for invoice matching, ageing and bank reconciliation](./finance-tools.svg)

I work in finance and accounting. I build open-source tools that help teams match payments, prioritise collections and spot gaps in bank statements.

Each tool runs offline in your browser and calculates INR amounts in paise. Your files stay on your device.

## Try a sample

Choose a ZIP, extract it and open the HTML file named after the project. Each one starts with fictional records. No account or installation is required.

| Project | What to check in the sample | Download |
| --- | --- | --- |
| [**PaisePair**](https://github.com/Leoooo07/PaisePair) | **Invoice matching** · Select **Review** and search for `Banyan`. Two payments compete for one ₹5,800 invoice. | [ZIP](https://github.com/Leoooo07/PaisePair/archive/refs/heads/main.zip) |
| [**DueLens**](https://github.com/Leoooo07/DueLens) | **Receivables ageing** · Choose **All overdue** and **Customers**. North Kite owes ₹48,100 across three overdue invoices. | [ZIP](https://github.com/Leoooo07/DueLens/archive/refs/heads/main.zip) |
| [**StatementCheck**](https://github.com/Leoooo07/StatementCheck) | **Bank reconciliation** · Enter `12256` in **Closing INR** and click **Update current report**. The closing balance matches, yet record 4 is ₹25 short. | [ZIP](https://github.com/Leoooo07/StatementCheck/archive/refs/heads/main.zip) |

## Verify a result

Run `node --test test.cjs` in the extracted project folder with Node.js 24 or newer. The tests cover calculations, filters and CSV exports. PaisePair also includes a [command-line interface](https://github.com/Leoooo07/PaisePair#command-line).

**Recent changes** · [PaisePair](https://github.com/Leoooo07/PaisePair/commits/main/) · [DueLens](https://github.com/Leoooo07/DueLens/commits/main/) · [StatementCheck](https://github.com/Leoooo07/StatementCheck/commits/main/)

## Contribute

If a result looks wrong, open an issue in the relevant project. Include the smallest fictional example that reproduces it, the settings you used and the expected and actual results. Keep real invoices, statements and customer details private.

All three projects use the MIT license. Development and maintenance include AI assistance.
