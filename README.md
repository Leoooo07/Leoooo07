![Offline finance tools for invoice matching, ageing and bank reconciliation](./finance-tools.svg)

I work in finance and accounting. I build open-source tools that help teams match payments, prioritise collections and spot gaps in bank statements.

Each tool runs offline in your browser and calculates INR amounts in paise. Your files stay on your device.

## Try a sample

Download one HTML file and open it in a desktop browser. Each tool starts with fictional records. No account or installation is required.

| Project | What to check in the sample | Download |
| --- | --- | --- |
| [**PaisePair**](https://github.com/Leoooo07/PaisePair) | **Invoice matching** · Select **Review** and search for `Banyan`. Two payments compete for one ₹5,800 invoice. | [HTML](https://github.com/Leoooo07/PaisePair/releases/download/v0.1.0/PaisePair.html) |
| [**DueLens**](https://github.com/Leoooo07/DueLens) | **Receivables ageing** · Choose **All overdue** and **Customers**. North Kite owes ₹48,100 across three overdue invoices. | [HTML](https://github.com/Leoooo07/DueLens/releases/download/v0.1.0/DueLens.html) |
| [**StatementCheck**](https://github.com/Leoooo07/StatementCheck) | **Bank reconciliation** · Enter `12256` in **Closing INR** and click **Update current report**. The closing balance matches, yet record 4 is ₹25 short. | [HTML](https://github.com/Leoooo07/StatementCheck/releases/download/v0.1.0/StatementCheck.html) |

## Verify a result

For the full source, choose **Source ZIP** in a project’s README. Extract the folder and run `node --test test.cjs` with Node.js 24 or newer. The tests cover calculations, filters and CSV exports. PaisePair also includes a [command-line interface](https://github.com/Leoooo07/PaisePair#command-line).

**Recent changes** · [PaisePair](https://github.com/Leoooo07/PaisePair/commits/main/) · [DueLens](https://github.com/Leoooo07/DueLens/commits/main/) · [StatementCheck](https://github.com/Leoooo07/StatementCheck/commits/main/)

## Contribute

**First pull request?** Each example below includes a way to reproduce the problem and test a change. Check the issue status before starting.

- [PaisePair · Keep search results when a name has extra spaces](https://github.com/Leoooo07/PaisePair/issues/1)
- [DueLens · Distinguish customer and invoice counts](https://github.com/Leoooo07/DueLens/issues/1)
- [StatementCheck · Search in either supported date format](https://github.com/Leoooo07/StatementCheck/issues/1)

**Trying a tool?** Use **Give feedback** in its README to describe a confusing step or an unexpected result. Use fictional records only.

All three projects use the MIT license. Development and maintenance include AI assistance.
