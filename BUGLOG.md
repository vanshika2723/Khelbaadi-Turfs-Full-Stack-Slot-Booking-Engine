
# Bug log

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
| --- | --- | --- | --- | --- | --- |
| 1 | C2 | Vijay Nagar Saturday's final 23:00 slot was missing. | `src/slots.js`, `openHours()` ignored the venue's configured `lateClose` settings. | Use the special closing time on configured late-close days. | `test/slots.test.js`: "VN-C1 on a Saturday also has the late 23:00 slot" |
| 2 | C3 | Weekday slots starting at 17:00 had the wrong price. | `src/pricing.js`, `priceFor()` used `hour > 17`, excluding 17:00 from peak pricing. | Changed the condition to `hour >= 17`. | `test/pricing.test.js`: "weekday box cricket: off-peak before 17:00, peak from 17:00" |
| 3 | C5 | Valid Indian phone numbers with country code or leading zero were rejected. | `src/phone.js`, `normalisePhone()` did not normalize all supported formats. | Strip spaces, hyphens and supported prefixes; validate and store 10 digits. | `test/holds.test.js`: "one phone number may hold at most 2 slots at a time, however it is written" |
| 4 | Additional | Prices displayed paise as whole rupees and used incorrect grouping. | `src/format.js`, `formatRupees()` formatted the paise integer directly. | Divide by 100, use Indian grouping and show paise only when non-zero. | `test/format.test.js`: "paise are shown as rupees" |
| 5 | Additional | Weekend detection could change depending on the computer's timezone. | `src/pricing.js`, `priceFor()` used `new Date(date).getDay()` instead of the project's IST date helper. | Use `weekdayOf()` from `src/ist.js`. | `test/pricing.test.js`: "a Monday is not a weekend" |
| 6 | Additional | Special weekday dates did not receive the surcharge. | `src/pricing.js`, `priceFor()` compared a date string with objects in `special.dates`. | Match each entry using `special.dates.some(item => item.date === date)`. | `test/pricing.test.js`: "a special date on a weekday adds Rs 200" |
| 7 | Additional | Expired holds could continue to block a slot or count against a customer's hold limit. | `src/holds.js`, expired active holds were not released before checking availability and hold limits. | Release expired holds before processing a new hold; exclude expired holds from the grid. | `test/holds.test.js`: "when a hold expires, the slot is free again" |
| 8 | Additional | A customer could confirm a hold after its expiry. | `src/holds.js`, `confirmHold()` did not correctly reject an expired active hold. | Check expiry and return HTTP 410 with `HOLD_EXPIRED`. | `test/holds.test.js`: "confirming at or after expiry gives 410 HOLD_EXPIRED" |
| 9 | Additional | Retrying confirmation could create duplicate bookings. | `src/holds.js`, `confirmHold()` did not return the existing booking for an already confirmed hold. | Return the existing booking reference on repeated confirmation. | `test/holds.test.js`: "confirming twice returns the same booking (safe to retry)" |
| 10 | Additional | Simultaneous requests could attempt to claim the same slot. | Database schema had no unique constraint for active or confirmed slot claims. | Added a partial unique index in a separate migration so the database enforces one claim per slot. | `test/holds.test.js`: "twenty people press Hold on the same slot at the same moment: exactly one wins" |

## The migration I added

File: `db/migrations/002_prevent_double_booking.sql`

It creates a partial unique index named `one_claim_per_slot` on `holds(slot_id)` for rows whose status is `active` or `confirmed`.

A JavaScript availability check alone cannot prevent two simultaneous requests from both seeing a slot as free. The database constraint provides the final protection, even when requests arrive concurrently.


## Replay results

- Self-check day 2026-11-28: `Every response matches what was expected.` Fingerprint: `43ce276db1`.
- Proof day 2026-12-05: Fingerprint: `c81cc53bd3`. Requests: 499. Bookings: 98. Booked value: ₹1,32,200.

## One thing I learned

I learned that booking rules must be enforced consistently in application code and at the database level. I also learned to use IST-specific date helpers instead of relying on the computer's timezone. Automated tests help catch edge cases such as expired holds, repeated confirmations and simultaneous booking requests.
