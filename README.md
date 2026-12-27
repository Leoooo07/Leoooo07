![Offline tools for cash flow, refunds and reconciliation](./finance-tools.svg)

I'm Hemant. I work in finance and accounting and build open-source tools for cash flow planning, refund tracking and bank reconciliation.

**Start here** · [Plan around a late payment](https://github.com/Leoooo07/BufferDays) · [Check a missing refund](https://github.com/Leoooo07/RefundTally) · [Match invoices to payments](https://github.com/Leoooo07/PaisePair)

## Try a sample

Download one HTML file and open it in a desktop browser. Each app starts with fictional records, calculates INR in paise and runs offline. No account or bank connection is required.

| Project | What to try | Latest download |
| --- | --- | --- |
| [**BufferDays**](https://github.com/Leoooo07/BufferDays) | Test a late salary or client payment. Try two days of delay and then three to see when the ₹4,000 reserve breaks. | [HTML](https://github.com/Leoooo07/BufferDays/releases/latest/download/BufferDays.html) |
| [**RefundTally**](https://github.com/Leoooo07/RefundTally) | Check a partial refund. Two ₹640 credits compete for one claim and stay unlinked until reviewed. | [HTML](https://github.com/Leoooo07/RefundTally/releases/latest/download/RefundTally.html) |
| [**PaisePair**](https://github.com/Leoooo07/PaisePair) | Under **Review**, choose **View candidates** on `INV-103` to compare two ₹5,800 payments. | [HTML](https://github.com/Leoooo07/PaisePair/releases/latest/download/PaisePair.html) |
| [**DueLens**](https://github.com/Leoooo07/DueLens) | Export **Customers** by age. Of North Kite’s ₹48,100 overdue, ₹18,300 is 61–90 days late. | [HTML](https://github.com/Leoooo07/DueLens/releases/latest/download/DueLens.html) |
| [**StatementCheck**](https://github.com/Leoooo07/StatementCheck) | Enter `12256` under **Closing INR** and update the report. The close matches while record 4 is ₹25 short. | [HTML](https://github.com/Leoooo07/StatementCheck/releases/latest/download/StatementCheck.html) |

## Connect two tools

- **DueLens → BufferDays** · Export individual invoices and append them to a cash plan. Try a later collection date to see when the balance falls below your reserve.
- **StatementCheck → RefundTally** · Export relevant bank rows and append the credits for review. Verify the references before linking any refund.

## Verify a result

Choose **Source ZIP** in a project’s README, extract it and run `node --test test.cjs` with Node.js 24 or newer. PaisePair also includes a [command-line interface](https://github.com/Leoooo07/PaisePair#command-line).

**Recent changes** · [BufferDays](https://github.com/Leoooo07/BufferDays/commits/main/) · [RefundTally](https://github.com/Leoooo07/RefundTally/commits/main/) · [PaisePair](https://github.com/Leoooo07/PaisePair/commits/main/) · [DueLens](https://github.com/Leoooo07/DueLens/commits/main/) · [StatementCheck](https://github.com/Leoooo07/StatementCheck/commits/main/)

## Contribute

**First pull request?** [DueLens issue #1](https://github.com/Leoooo07/DueLens/issues/1) asks for a clearer result count for screen reader users. In the sample, choose **All overdue** and **Customers**, then search for `North Kite`. One row represents three invoices totalling ₹48,100. Can you make the count announce both numbers?

Check the issue and [open pull requests](https://github.com/Leoooo07/DueLens/pulls) before starting. The [contribution guide](https://github.com/Leoooo07/DueLens/blob/main/CONTRIBUTING.md) explains how to test your change.

**Trying a tool?** Use **Give feedback** in its README to describe a confusing step or an unexpected result. Use fictional records only.

All five tools use the MIT license. Development and maintenance include AI assistance.
