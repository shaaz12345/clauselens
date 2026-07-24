# ClauseLens

Contract intelligence for startup legal teams and boutique firms. ClauseLens turns a slow,
manual contract read into a guided review: ask questions in plain English and get an answer
with a citation to the exact clause, see risky clauses flagged automatically, review key
dates and obligations, and export a plain-English summary.

This is a local React port of the original Claude Artifacts prototype built in Workshop 1.4.

## Features

- **Contract intake** — pick a sample agreement or paste your own text
- **Cited Q&A** — ask a question, get an answer with a citation and the exact source clause
- **Risk radar** — screens six clause categories (auto-renewal, liability cap, indemnification,
  termination, IP/ownership, confidentiality) and flags each as OK / Review / Needs review
- **Key dates & obligations** — effective dates, notice deadlines, payment terms, and duties
- **Plain-English summary** — one-click copy to clipboard or download as `.txt`

## Tech stack

- **React 18** + **Vite** — fast local dev server and build tooling
- Plain CSS (custom properties, no framework) ported from the original artifact
- No backend — retrieval is simulated client-side with keyword scoring over sample clause
  data (see [`src/data/contracts.js`](./src/data/contracts.js)); a production build would add
  a FastAPI backend, embeddings, and a vector store, per the Workshop 1.3 architecture

## Project structure

```
clauselens-app/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # top-level state machine (login → intake → indexing → workspace)
│   ├── index.css              # all styling (ported from the original artifact)
│   ├── data/
│   │   └── contracts.js       # sample contracts + risk-screening logic
│   └── components/
│       ├── Icon.jsx
│       ├── LoginScreen.jsx
│       ├── IntakeScreen.jsx
│       ├── IndexingScreen.jsx
│       ├── Sidebar.jsx
│       ├── Workspace.jsx
│       ├── AskTab.jsx
│       ├── RiskTab.jsx
│       ├── DatesTab.jsx
│       ├── SummaryTab.jsx
│       └── Toast.jsx
└── README.md
```

## Running locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically **http://localhost:5173**).

To build a production bundle:

```bash
npm run build
npm run preview
```

## Notes

This prototype runs entirely in the browser — no data leaves the page, and no account or
server is required. It is a validation artifact for the ClauseLens concept, not a production
system; see the Workshop 1.4 validation report for what a production deployment would add
(real embeddings and vector search, a backend API, authentication, and PII redaction).
