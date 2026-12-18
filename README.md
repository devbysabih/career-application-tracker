# Career Application Tracker

A clean, lightweight dashboard to track job applications, deadlines, tests, merit lists and results — built by **Sabih Ullah** ([@devbysabih](https://github.com/devbysabih)).

Applying for many posts at once is easy to lose track of: different portals, different deadlines, fee slips, roll numbers, test dates and merit lists. This tracker keeps every application in one place so nothing is missed.

## Screenshots

![Dashboard — stats, deadline alerts and applications](docs/screenshots/dashboard.svg)

![Deadline alerts and application cards with documents checklist](docs/screenshots/deadline-alerts.svg)

![Add application form](docs/screenshots/add-application.svg)

## Features

- **Deadline alerts** — posts still "To Apply" that close within 7 days are highlighted at the top, nearest first.
- **Smart ordering** — "To Apply" posts come first, sorted by nearest deadline.
- **Status colours** — To Apply, Applied, Test Scheduled, Result Awaited, Selected and Closed each have a distinct colour.
- **Fit badge** — mark each post Strong, Medium or Weak fit for your profile.
- **Fee tracking** — separate ticks for *fee paid* and *fee verified on the portal*, so an application is only "complete" when both are done.
- **Missing-info flags** — note anything still needed (attested documents, equivalence, NOC, etc.).
- **Documents checklist** — per-post checklist (CNIC, degree, transcript, domicile, photo, roll number slip...).
- **Merit position** — record overall and quota/zone position when merit lists are published.
- **Search and filters** — search by post or organization, filter by organization and status.
- **Stats header** — totals for each stage at a glance.
- **Archive** — closed posts move to a collapsed archive at the bottom.
- **Private by design** — your entries are stored only in your browser (`localStorage`). The repository contains sample/demo data only.

## How to use

1. Open `index.html` in any modern browser — no build step or server needed.
2. Click **+ Add application** and fill in the post title, organization, status, fit and deadline.
3. Add the documents you need and tick them off as you prepare them.
4. Tick **Fee paid** after payment and **Fee verified** once the portal confirms it.
5. Update the status as you move: To Apply → Applied → Test Scheduled → Result Awaited → Selected.
6. When a merit list appears, record your merit position on the card.
7. Use search and the organization/status filters to find any post instantly.

## Setup (optional, for development)

```bash
git clone https://github.com/devbysabih/career-application-tracker.git
cd career-application-tracker
# then simply open index.html, or serve it:
npx serve .
```

## Project structure

```
career-application-tracker/
├── index.html      # Dashboard page structure
├── css/
│   └── styles.css  # Light professional theme, status colours, cards
├── js/
│   ├── data.js     # Sample/demo applications
│   └── app.js      # Rendering, alerts, filters, form, checklist, archive
├── docs/
│   └── screenshots/  # Desktop screenshots used in this README
└── README.md
```

## Tech stack

- HTML5, CSS3, vanilla JavaScript — no framework, no dependencies
- `localStorage` for persistence
- Responsive layout for mobile and desktop

## Roadmap

- Import/export applications as JSON or CSV
- Deadline reminder notifications
- Dark theme
- Test-date and roll-number fields per post

## License

MIT — see [LICENSE](LICENSE).

---

Built by Sabih Ullah, a computer science graduate from Charsadda, Pakistan, who builds business websites and AI automation tools. More work: [github.com/devbysabih](https://github.com/devbysabih)
