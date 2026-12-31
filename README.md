# Hemant Raut · Finance & accounting

[![Cash Trace — ₹80,000 in profit, ₹40,000 less cash. Try the interactive case.](./cash-trace.svg)](https://leoooo07.github.io/Leoooo07/cash-trace.html)

I build open-source tools for accountants who need to explain a number, trace it to the ledger and decide what to do next.

**[Try Cash Trace](https://leoooo07.github.io/Leoooo07/cash-trace.html)** · [Inspect the calculations](./cash-trace.html) · [Run the tests](./cash-trace.test.cjs)

A fictional studio earned ₹80,000 but spent ₹40,000 more cash than it received. Can you protect its reserve without delaying supplier payments? Move three sliders, compare the bank ledger with the profit bridge and export your working paper.

<details><summary>How to verify the model</summary>

Run `node --test cash-trace.test.cjs` from the repository root with Node.js 24. The tests compare direct and indirect cash flow across all 17,425 slider combinations. No packages or credentials required.

</details>

[**Portfolio**](https://leoooo07.github.io/Leoooo07/) · [**Leo Finance OS**](https://leoooo07.github.io/LeoFinanceOS/LeoFinanceOS.html) · [Repositories](https://github.com/Leoooo07?tab=repositories) · [Contributors](#contributors)

## Audit Duel · Challenge a colleague

[![Audit Duel. One error is hiding in a fictional purchase book.](./audit-duel.png)](https://leoooo07.github.io/Leoooo07/audit-duel.html)

**[Find today’s error](https://leoooo07.github.io/Leoooo07/audit-duel.html)** · [Plant one for a colleague](https://leoooo07.github.io/Leoooo07/audit-duel.html#plant) · [Run the tests](./audit-duel.test.cjs)

Three control totals tell you where to look in a twelve-invoice purchase book. Report the error, then hide one of your own and send the link. Your colleague gets the altered book without the answer. No sign-in or server.

<details><summary>What can be hidden, and how it is tested</summary>

Swapped digits, a duplicate invoice, a wrong GST rate, a bill split below the approval limit, a July receipt booked in June, or a payment to an unconfirmed bank account. The tests plant every error in every eligible invoice across 100 books, 6,204 cases in all. A separate checker, which is not told the answer, must find exactly one error each time.

</details>

## LedgerWarehouse · PostgreSQL, Python and Power BI

**[Power BI project and preview](https://github.com/Leoooo07/LedgerWarehouse/blob/main/powerbi/README.md)** · **[Explore the warehouse](https://github.com/Leoooo07/LedgerWarehouse)** · [SQL models](https://github.com/Leoooo07/LedgerWarehouse/blob/main/sql/marts.sql) · [June reconciliation](https://github.com/Leoooo07/LedgerWarehouse/blob/main/example/reconciliation.csv)

A ₹2,500 bank shortfall hides four exceptions in this fictional close. Trace the split credit, check which receipt cleared in July and see how the collection queue prioritises ₹1.5 lakh overdue.

## MarginBridge · Python and Excel

**[Explore profit drivers](https://leoooo07.github.io/MarginBridge/)** · [Download sample workbook](https://leoooo07.github.io/MarginBridge/sample.xlsx) · [Python source](https://github.com/Leoooo07/MarginBridge/blob/main/marginbridge.py)

Why did operating profit fall by ₹1 lakh when sales grew by ₹2.2 lakh? Test a discount change in the browser or run the Python report across products to reconcile volume, price and costs in Excel.

## The CFO Challenge

**[Investigate The Missing ₹12 Lakh](https://leoooo07.github.io/The-CFO-Challenge/investigation.html)** · [Play Payroll Friday](https://leoooo07.github.io/The-CFO-Challenge/) · [Source and scoring](https://github.com/Leoooo07/The-CFO-Challenge)

Six files, twelve documents, one board meeting. Trace the differences, decide which payments to hold and explain what the company can recover. Choose Analyst for a guided case or CFO to work from the inbox. Print your decision report at the end.

## A 30-second cash flow case

**[Will a late receipt put payroll at risk?](https://leoooo07.github.io/Leoooo07/#case)** Compare a one-day delay with a two-day delay. Payroll clears in both cases. Can you spot when cash dips ₹10,000 below the reserve?

## Six offline finance tools

All six tools run offline as single HTML files. The demos use fictional records and calculate INR amounts in paise. You can try them without signing in or connecting a bank account.

| Project | What you can try | Live demo |
| --- | --- | --- |
| [**Leo Finance OS**](https://github.com/Leoooo07/LeoFinanceOS) | Review two ledger entries and compare GST amounts. | [Demo](https://leoooo07.github.io/LeoFinanceOS/LeoFinanceOS.html) |
| [**PaisePair**](https://github.com/Leoooo07/PaisePair) | Compare two ₹5,800 payments against one invoice. | [Demo](https://leoooo07.github.io/PaisePair/PaisePair.html) |
| [**StatementCheck**](https://github.com/Leoooo07/StatementCheck) | Trace a ₹25 discrepancy even when the closing balance agrees. | [Demo](https://leoooo07.github.io/StatementCheck/StatementCheck.html) |
| [**DueLens**](https://github.com/Leoooo07/DueLens) | See how much of a customer’s balance is 61–90 days late. | [Demo](https://leoooo07.github.io/DueLens/DueLens.html) |
| [**BufferDays**](https://github.com/Leoooo07/BufferDays) | Find the day a delayed payment breaks a ₹4,000 reserve. | [Demo](https://leoooo07.github.io/BufferDays/BufferDays.html) |
| [**RefundTally**](https://github.com/Leoooo07/RefundTally) | Decide which of two ₹640 credits belongs to a refund. | [Demo](https://leoooo07.github.io/RefundTally/RefundTally.html) |

**Leo Finance OS**  [![Latest release](https://img.shields.io/github/v/release/Leoooo07/LeoFinanceOS?color=177258)](https://github.com/Leoooo07/LeoFinanceOS/releases/latest) [![Checks](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/check.yml) [![Security](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/Leoooo07/LeoFinanceOS/actions/workflows/security.yml)

<details>
<summary>Download the tools and follow the sample cases</summary>

Download one HTML file and open it in a desktop browser. Each app starts with fictional records, calculates INR in paise and runs offline. No account or bank connection is required.

| Project | What to try | Latest download |
| --- | --- | --- |
| [**Leo Finance OS**](https://github.com/Leoooo07/LeoFinanceOS) · [Demo](https://leoooo07.github.io/LeoFinanceOS/LeoFinanceOS.html) | Review the two Blue Ink entries and compare GST amounts before closing the ledger. | [HTML](https://github.com/Leoooo07/LeoFinanceOS/releases/latest/download/LeoFinanceOS.html) |
| [**BufferDays**](https://github.com/Leoooo07/BufferDays) · [Demo](https://leoooo07.github.io/BufferDays/BufferDays.html) | Test a late salary or client payment. Try two days of delay and then three to see when the ₹4,000 reserve breaks. | [HTML](https://github.com/Leoooo07/BufferDays/releases/latest/download/BufferDays.html) |
| [**RefundTally**](https://github.com/Leoooo07/RefundTally) · [Demo](https://leoooo07.github.io/RefundTally/RefundTally.html) | Check a partial refund. Two ₹640 credits compete for one claim and stay unlinked until reviewed. | [HTML](https://github.com/Leoooo07/RefundTally/releases/latest/download/RefundTally.html) |
| [**PaisePair**](https://github.com/Leoooo07/PaisePair) · [Demo](https://leoooo07.github.io/PaisePair/PaisePair.html) | Under **Review**, choose **View candidates** on `INV-103` to compare two ₹5,800 payments. | [HTML](https://github.com/Leoooo07/PaisePair/releases/latest/download/PaisePair.html) |
| [**DueLens**](https://github.com/Leoooo07/DueLens) · [Demo](https://leoooo07.github.io/DueLens/DueLens.html) | Export **Customers** by age. Of North Kite’s ₹48,100 overdue, ₹18,300 is 61–90 days late. | [HTML](https://github.com/Leoooo07/DueLens/releases/latest/download/DueLens.html) |
| [**StatementCheck**](https://github.com/Leoooo07/StatementCheck) · [Demo](https://leoooo07.github.io/StatementCheck/StatementCheck.html) | Enter `12256` under **Closing INR** and update the report. The close matches while record 4 is ₹25 short. | [HTML](https://github.com/Leoooo07/StatementCheck/releases/latest/download/StatementCheck.html) |

</details>

<details>
<summary>See DueLens group three invoices under one customer</summary>

![DueLens filtering the example ledger for North Kite](demo.gif)

North Kite owes ₹48,100 across three overdue invoices. Switching to Customers shows one row while retaining all three invoices in the accessible count.

</details>

## Finance and technical toolkit

| Area | Tools and practices |
| --- | --- |
| Accounting | Zoho Books · Tally · SAP · Oracle · Excel |
| Audit and controls | Ledger review · Bank reconciliation · GST checks · Control testing |
| Planning | Receivables ageing · Cash flow forecasting · Payment scenarios |
| Development | PostgreSQL · SQL · Python · openpyxl · JavaScript · HTML · Node.js · GitHub Actions · Regression tests |

![JavaScript](https://img.shields.io/badge/JavaScript-143f3c) ![Node 24](https://img.shields.io/badge/Node.js-24-177258) ![Offline HTML](https://img.shields.io/badge/HTML-offline-336078) ![MIT](https://img.shields.io/badge/License-MIT-406476)

## Currently exploring

I'm building a CFO command center around daily finance decisions. Two workflows I'm working on are tracing a cash shortfall back to an overdue invoice and checking refund claims against bank credits.

<details>
<summary>Try these workflows across two tools</summary>

- **DueLens → BufferDays** · Export individual invoices and append them to a cash plan. Try a later collection date to see when the balance falls below your reserve.
- **StatementCheck → RefundTally** · Export relevant bank rows and append the credits for review. Verify the references before linking any refund.

</details>

## Contributors

Thanks to [Devesh-Yadav10](https://github.com/Devesh-Yadav10) for two merged fixes.

| Merged pull request | What changed |
| --- | --- |
| [PaisePair #2](https://github.com/Leoooo07/PaisePair/pull/2) | Party searches find names even when the spacing varies. |
| [StatementCheck #2](https://github.com/Leoooo07/StatementCheck/pull/2) | Transactions can be found using either supported date format. |

<details>
<summary>Contribute a test or verify a result</summary>

**First contribution?** Try adding a regression test for an all-income ledger in [SpendScope](https://github.com/Leoooo07/LeoFinanceOS/blob/main/CONTRIBUTING.md). Check that the category list stays empty, with no division by zero. Check [open work](https://github.com/Leoooo07/LeoFinanceOS/pulls) before starting. Use fictional examples only.

Choose **Code → Download ZIP** in one of the six offline tool repositories, extract it and run `node --test test.cjs` with Node.js 24 or newer. PaisePair also includes a [command-line interface](https://github.com/Leoooo07/PaisePair#command-line).

**Recent changes** · [Leo Finance OS](https://github.com/Leoooo07/LeoFinanceOS/commits/main/) · [BufferDays](https://github.com/Leoooo07/BufferDays/commits/main/) · [RefundTally](https://github.com/Leoooo07/RefundTally/commits/main/) · [PaisePair](https://github.com/Leoooo07/PaisePair/commits/main/) · [DueLens](https://github.com/Leoooo07/DueLens/commits/main/) · [StatementCheck](https://github.com/Leoooo07/StatementCheck/commits/main/)

</details>

All six projects use the MIT license. Development and maintenance include AI assistance.
