# Khelbaadi Turfs – Full Stack Slot Booking Engine

A full-stack turf booking application built for Khelbaadi Turfs. It allows customers to view available sports slots, check prices, temporarily hold slots, and confirm bookings.

## Project Overview

Khelbaadi Turfs is a booking engine designed for managing Box Cricket and Football 5-a-side turf reservations.

The application follows India Standard Time (IST) and supports booking rules, slot availability, dynamic pricing, temporary holds, and booking confirmation.

## Features

- View available turf slots by venue and date.
- Support for Box Cricket and Football 5-a-side.
- Dynamic weekday, weekend, peak-hour, and special-date pricing.
- Temporary slot holds with a 10-minute expiry.
- Indian mobile number validation and normalization.
- Maximum two active holds per phone number.
- Booking confirmation and release functionality.
- Protection against duplicate bookings.
- IST-based date and time handling.
- Indian Rupee price formatting.
- Automated tests and replay verification.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- SQLite
- HTML
- CSS
- Git and GitHub
- Node.js Test Runner

## Project Structure

```text
starter/
├── .github/
│   └── workflows/
├── data/
├── db/
│   └── migrations/
├── docs/
│   ├── booking-rules.md
│   ├── complaints.md
│   └── screenshot-booking.png
├── public/
├── replay-output/
├── src/
├── test/
├── tools/
├── BUGLOG.md
├── package.json
└── server.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/vanshika2723/Khelbaadi-Turfs-Full-Stack-Slot-Booking-Engine.git
```

Open the project folder:

```bash
cd Khelbaadi-Turfs-Full-Stack-Slot-Booking-Engine
```

Install dependencies:

```bash
npm install
```

## Run the Application

```bash
npm run demo
```

Open in your browser:

```text
http://localhost:3000
```

## Run Tests

```bash
npm test
```

## Replay Verification

Run the self-check replay:

```bash
npm run replay -- data/replay-2026-11-28.jsonl
```

Run the proof-day replay:

```bash
npm run replay -- data/replay-2026-12-05.jsonl
```

Replay summaries are stored in the `replay-output/` directory.

## Database Integrity

A separate migration was added to prevent multiple active or confirmed claims for the same slot.

Migration:

```text
db/migrations/002_prevent_double_booking.sql
```

It creates a partial unique index on `holds(slot_id)` for active and confirmed holds.

## Documentation

- `docs/booking-rules.md` – Booking requirements and business rules.
- `docs/complaints.md` – Reported booking issues.
- `BUGLOG.md` – Bugs, root causes, fixes, and test evidence.
- `docs/screenshot-booking.png` – Booking page screenshot.
- `replay-output/` – Replay verification summaries.

## Author

**Vanshika Khandelwal**

Full Stack Development Project

## License

This project was developed as a full-stack development task.
