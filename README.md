# Hemant Raut · Finance & accounting

I build open-source finance automation for reconciliation, receivables, refunds and cash planning. The tools help accountants explain a number, trace it to the ledger and decide what to do next.

[**Portfolio**](https://hemantlabs.github.io/hemantlabs/) · [**Leo Finance OS**](https://hemantlabs.github.io/LeoFinanceOS/LeoFinanceOS.html) · [Repositories](https://github.com/hemantlabs?tab=repositories) · [Contributors](#contributors)

## KeepTheBooks · A company run by strangers, here on GitHub

[![The tea company as it stands right now, with the next journal entry waiting.](https://raw.githubusercontent.com/hemantlabs/KeepTheBooks/main/books.svg)](https://github.com/hemantlabs/KeepTheBooks)

**[Record the next entry](https://github.com/hemantlabs/KeepTheBooks)** · [Read the ledger](https://github.com/hemantlabs/KeepTheBooks#the-ledger) · [How it works](https://github.com/hemantlabs/KeepTheBooks#how-it-works)

This picture is live. Something has just happened at a fictional tea company and it needs a journal entry. Open an issue, write the debits and credits, and a bot checks them. Get it right and the accounts change for everyone, with your name in the ledger.

## Tools for daily finance work

Each tool is one HTML file that runs offline. Open it, try the fictional records, then load your own CSV. Amounts are calculated in paise. No sign-in and no bank connection.

- [**PaisePair**](https://hemantlabs.github.io/PaisePair/PaisePair.html) · Match invoices to payments, and see why two ₹5,800 receipts compete for one invoice. [Source](https://github.com/hemantlabs/PaisePair) · [Download](https://github.com/hemantlabs/PaisePair/releases/latest/download/PaisePair.html)
- [**StatementCheck**](https://hemantlabs.github.io/StatementCheck/StatementCheck.html) · Find the line where a bank statement stops adding up, even when the closing balance agrees. Reads common bank CSV layouts as they are. [Source](https://github.com/hemantlabs/StatementCheck) · [Download](https://github.com/hemantlabs/StatementCheck/releases/latest/download/StatementCheck.html)
- [**DueLens**](https://hemantlabs.github.io/DueLens/DueLens.html) · See who owes what by age, and the fewest customers to call for the cash you need. [Source](https://github.com/hemantlabs/DueLens) · [Download](https://github.com/hemantlabs/DueLens/releases/latest/download/DueLens.html)
- [**BufferDays**](https://hemantlabs.github.io/BufferDays/BufferDays.html) · Test a late receipt against upcoming bills and your cash reserve. [Source](https://github.com/hemantlabs/BufferDays) · [Download](https://github.com/hemantlabs/BufferDays/releases/latest/download/BufferDays.html)
- [**RefundTally**](https://hemantlabs.github.io/RefundTally/RefundTally.html) · Track promised refunds against bank credits, including split and reversed ones. [Source](https://github.com/hemantlabs/RefundTally) · [Download](https://github.com/hemantlabs/RefundTally/releases/latest/download/RefundTally.html)
- [**Leo Finance OS**](https://hemantlabs.github.io/LeoFinanceOS/LeoFinanceOS.html) · Review a ledger before month end for repeats, GST differences and unusual entries. [Source](https://github.com/hemantlabs/LeoFinanceOS) · [Download](https://github.com/hemantlabs/LeoFinanceOS/releases/latest/download/LeoFinanceOS.html)

**They work together.** Export open invoices from DueLens and append them to a BufferDays cash plan. Export bank rows from StatementCheck and append the credits to RefundTally.

## BooksCI · A spell-check for accounting files

[![BooksCI marks line 4 of a bank statement in a pull request. The balance should be 3,57,840.00 but the file says 3,58,740.00.](https://raw.githubusercontent.com/hemantlabs/BooksCI/main/preview.png)](https://github.com/hemantlabs/BooksCI/pull/1/files)

**[See it catch six mistakes](https://github.com/hemantlabs/BooksCI/pull/1/files)** · [Add it to your repository](https://github.com/hemantlabs/BooksCI#add-it-to-your-repository) · [What it checks](https://github.com/hemantlabs/BooksCI#what-it-checks)

A GitHub Action that reads journals, invoice lists and bank statements in a pull request and marks the exact line that is wrong. It takes files as banks and accounting software export them. Setup is one short file.

## Cases to solve

[![ControlCrashTest. A starter checklist catches 63 of 200 planted errors.](https://raw.githubusercontent.com/hemantlabs/ControlCrashTest/main/preview.png)](https://hemantlabs.github.io/ControlCrashTest/ControlCrashTest.html)

- [**ControlCrashTest**](https://hemantlabs.github.io/ControlCrashTest/ControlCrashTest.html) · 200 errors are planted in a clean purchase book. The starter checklist catches 63. Which control would you add next, and what does it cost in false alarms? [Source and method](https://github.com/hemantlabs/ControlCrashTest)
- [**Audit Duel**](https://hemantlabs.github.io/hemantlabs/audit-duel.html) · One error hides in twelve invoices, with a new case every day. Find it, then hide your own and send the link. [Plant one for a colleague](https://hemantlabs.github.io/hemantlabs/audit-duel.html#plant)
- [**The Missing ₹12 Lakh**](https://hemantlabs.github.io/The-CFO-Challenge/investigation.html) · Twelve documents and one board meeting. Which payments do you hold, and what can the company recover? [Payroll Friday](https://hemantlabs.github.io/The-CFO-Challenge/) · [Source](https://github.com/hemantlabs/The-CFO-Challenge)
- [**Cash Trace**](https://hemantlabs.github.io/hemantlabs/cash-trace.html) · A studio earned ₹80,000 but ended with ₹40,000 less cash. Can you protect its reserve without delaying suppliers? [Source](./cash-trace.html)
- [**MarginBridge**](https://hemantlabs.github.io/MarginBridge/) · Sales grew by ₹2.2 lakh and operating profit fell by ₹1 lakh. How much came from volume, price and cost? [Python source](https://github.com/hemantlabs/MarginBridge) · [Sample workbook](https://hemantlabs.github.io/MarginBridge/sample.xlsx)
- [**LedgerWarehouse**](https://github.com/hemantlabs/LedgerWarehouse) · A ₹2,500 bank shortfall hides four exceptions. Trace each one through PostgreSQL. [Power BI](https://github.com/hemantlabs/LedgerWarehouse/blob/main/powerbi/README.md) · [SQL models](https://github.com/hemantlabs/LedgerWarehouse/blob/main/sql/marts.sql)

## A 30-second cash flow case

**[Will a late receipt put payroll at risk?](https://hemantlabs.github.io/hemantlabs/#case)** Compare a one-day delay with a two-day delay. Payroll clears in both cases. Can you spot when cash dips ₹10,000 below the reserve?

## Finance and technical toolkit

- **Accounting** · Zoho Books · Tally · SAP · Oracle · Excel
- **Audit and controls** · Ledger review · Bank reconciliation · GST checks · Control testing
- **Planning** · Receivables ageing · Cash flow forecasting · Payment scenarios
- **Development** · PostgreSQL · SQL · Python · openpyxl · JavaScript · HTML · Node.js · GitHub Actions · Regression tests

## Currently exploring

I'm building a CFO command center around daily finance decisions. Two workflows I'm working on are tracing a cash shortfall back to an overdue invoice and checking refund claims against bank credits.

## Contributors

Thanks to [Devesh-Yadav10](https://github.com/Devesh-Yadav10) for two merged fixes.

- [PaisePair #2](https://github.com/hemantlabs/PaisePair/pull/2) · Party searches find names even when the spacing varies.
- [StatementCheck #2](https://github.com/hemantlabs/StatementCheck/pull/2) · Transactions can be found using either supported date format.

<details>
<summary>Contribute a test or verify a result</summary>

**First contribution?** Try adding a regression test for an all-income ledger in [SpendScope](https://github.com/hemantlabs/LeoFinanceOS/blob/main/CONTRIBUTING.md). Check that the category list stays empty, with no division by zero. Check [open work](https://github.com/hemantlabs/LeoFinanceOS/pulls) before starting. Use fictional examples only.

Choose **Code → Download ZIP** in one of the six offline tool repositories, extract it and run `node --test test.cjs` with Node.js 24 or newer. PaisePair also includes a [command-line interface](https://github.com/hemantlabs/PaisePair#command-line).

</details>

Every tool and case repository linked here uses the MIT license. All records are fictional. Development and maintenance include AI assistance.
