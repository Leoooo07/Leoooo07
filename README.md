![Offline tools for cash flow, refunds and reconciliation](./finance-tools.svg)

I'm Hemant Raut. I work in finance and accounting and build open-source tools for cash flow planning, refund tracking and bank reconciliation.

[**Explore the portfolio**](https://leoooo07.github.io/Leoooo07/) · [**Try Leo Finance OS**](https://leoooo07.github.io/LeoFinanceOS/LeoFinanceOS.html)

![JavaScript](https://img.shields.io/badge/JavaScript-143f3c) ![Node 24](https://img.shields.io/badge/Node.js-24-177258) ![Offline HTML](https://img.shields.io/badge/HTML-offline-336078) ![MIT](https://img.shields.io/badge/License-MIT-406476)

**Leo Finance OS**  [![Latest release](https://img.shields.io/github/v/release/Leoooo07/LeoFinanceOS?color=177258)](https://github.com/Leoooo07/LeoFinanceOS/releases/latest) [![Checks](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/check.yml) [![Security](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/security.yml)

**Try a 30-second case** · [Will a late receipt put payroll at risk?](https://leoooo07.github.io/Leoooo07/#case) Move the collection date by two days and inspect the cash shortfall.

**Start here** · [Plan around a late payment](https://github.com/Leoooo07/BufferDays) · [Check a missing refund](https://github.com/Leoooo07/RefundTally) · [Match invoices to payments](https://github.com/Leoooo07/PaisePair)

## Try a sample

Download one HTML file and open it in a desktop browser. Each app starts with fictional records, calculates INR in paise and runs offline. No account or bank connection is required.

| Project | What to try | Latest download |
| --- | --- | --- |
| [**Leo Finance OS**](https://github.com/Leoooo07/LeoFinanceOS) · [Demo](https://leoooo07.github.io/LeoFinanceOS/LeoFinanceOS.html) | Review the two Blue Ink entries and compare GST amounts before closing the ledger. | [HTML](https://github.com/Leoooo07/LeoFinanceOS/releases/latest/download/LeoFinanceOS.html) |
| [**BufferDays**](https://github.com/Leoooo07/BufferDays) · [Demo](https://leoooo07.github.io/BufferDays/BufferDays.html) | Test a late salary or client payment. Try two days of delay and then three to see when the ₹4,000 reserve breaks. | [HTML](https://github.com/Leoooo07/BufferDays/releases/latest/download/BufferDays.html) |
| [**RefundTally**](https://github.com/Leoooo07/RefundTally) · [Demo](https://leoooo07.github.io/RefundTally/RefundTally.html) | Check a partial refund. Two ₹640 credits compete for one claim and stay unlinked until reviewed. | [HTML](https://github.com/Leoooo07/RefundTally/releases/latest/download/RefundTally.html) |
| [**PaisePair**](https://github.com/Leoooo07/PaisePair) · [Demo](https://leoooo07.github.io/PaisePair/PaisePair.html) | Under **Review**, choose **View candidates** on `INV-103` to compare two ₹5,800 payments. | [HTML](https://github.com/Leoooo07/PaisePair/releases/latest/download/PaisePair.html) |
| [**DueLens**](https://github.com/Leoooo07/DueLens) · [Demo](https://leoooo07.github.io/DueLens/DueLens.html) | Export **Customers** by age. Of North Kite’s ₹48,100 overdue, ₹18,300 is 61–90 days late. | [HTML](https://github.com/Leoooo07/DueLens/releases/latest/download/DueLens.html) |
| [**StatementCheck**](https://github.com/Leoooo07/StatementCheck) · [Demo](https://leoooo07.github.io/StatementCheck/StatementCheck.html) | Enter `12256` under **Closing INR** and update the report. The close matches while record 4 is ₹25 short. | [HTML](https://github.com/Leoooo07/StatementCheck/releases/latest/download/StatementCheck.html) |

## Connect two tools

- **DueLens → BufferDays** · Export individual invoices and append them to a cash plan. Try a later collection date to see when the balance falls below your reserve.
- **StatementCheck → RefundTally** · Export relevant bank rows and append the credits for review. Verify the references before linking any refund.

## Verify a result

Choose **Code → Download ZIP** in a repository, extract it and run `node --test test.cjs` with Node.js 24 or newer. PaisePair also includes a [command-line interface](https://github.com/Leoooo07/PaisePair#command-line).

**Recent changes** · [Leo Finance OS](https://github.com/Leoooo07/LeoFinanceOS/commits/main/) · [BufferDays](https://github.com/Leoooo07/BufferDays/commits/main/) · [RefundTally](https://github.com/Leoooo07/RefundTally/commits/main/) · [PaisePair](https://github.com/Leoooo07/PaisePair/commits/main/) · [DueLens](https://github.com/Leoooo07/DueLens/commits/main/) · [StatementCheck](https://github.com/Leoooo07/StatementCheck/commits/main/)

## One customer, three invoices

![DueLens filtering the example ledger for North Kite](demo.gif)

North Kite owes ₹48,100 across three overdue invoices. Switching to Customers shows one row while retaining all three invoices in the accessible count.

## Contributors

Thanks to [Devesh-Yadav10](https://github.com/Devesh-Yadav10) for fixing [party search](https://github.com/Leoooo07/PaisePair/pull/2) and [date search](https://github.com/Leoooo07/StatementCheck/pull/2).

**First contribution?** Try adding a regression test for an all-income ledger in [SpendScope](https://github.com/Leoooo07/LeoFinanceOS/blob/main/CONTRIBUTING.md). Check that the category list stays empty, with no division by zero. Check [open work](https://github.com/Leoooo07/LeoFinanceOS/pulls) before starting. Use fictional examples only.

All six projects use the MIT license. Development and maintenance include AI assistance.
