# Mission: Loan-Free Home

A friendly, private student-loan payoff planner starring Grace (the astronaut) and Rocky (the alien).

## How to open it

Keep these three files together in one folder and double-click `index.html`:

- `index.html`: the whole site (layout, styles, and code)
- `grace.png`: Grace, with the background removed
- `rocky.png`: Rocky, with the background removed

There are no accounts, no servers, and no internet requirement. To share it, send all three files (a zipped folder is easiest).

## What's inside

1. **Training**: five short levels on principal, interest, minimum payments, extra payments, and federal vs. private loans
2. **My loans**: add, name, edit, and remove loans with a slider and exact-number box for each value. It starts with sample data.
3. **Timeline**: one bar per loan plus a combined total, with payoff date, time left, total paid, and total interest
4. **Booster**: an extra-payment simulator with a ship race, months saved, and interest saved. Extra money goes to the highest rate first (default) or the smallest balance first, and paid-off payments roll into the next loan.
5. **Goal**: choose a finish time and see the monthly payment needed plus a month-by-month plan
6. **Checklist**: real-world steps with progress and celebrations

## Privacy

Data is saved only in the browser's `localStorage` on that device. Nothing is sent anywhere. Use **Reset my data** at the bottom of the page to erase it.

## Accuracy

All loan math lives in one clearly marked `<script id="loan-math">` block in `index.html`. Automatic checks run on every page load. See **Accuracy self-check** at the bottom of the page. For example:

- $30,000 at 6.5% over 10 years costs about $340.64/month and about $10,877 in interest
- A 5-year goal for that loan needs about $586.99/month, or about $246.35 extra
- Two $15,000 loans at $170.32 each finish in 10 years and match the single-loan totals

Results are estimates, for education only, not financial advice. Check [StudentAid.gov](https://studentaid.gov/) or your loan servicer for current repayment options.
