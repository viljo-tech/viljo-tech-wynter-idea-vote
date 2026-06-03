# Wynter · Idea Vote

A tiny, link-shareable live voting page for the feature-ideas round. No login for
voters. Tallies update live for everyone on the link and start from the
pre-meeting vote counts.

## What's inside

```
wynter-vote/
├── server.js          Express server: serves the page + /api endpoints
├── votes.js           Vote logic (seed counts, aggregation, budget) — unit-tested
├── public/
│   └── index.html     The voting UI (all CSS/JS inline)
├── package.json
└── .gitignore
```

## Run locally

```bash
npm install
npm start          # -> http://localhost:3000
```

## Deploy to Railway (GitHub flow)

1. Put these files in a repo (e.g. `viljo-tech/wynter-idea-vote`) and push to GitHub.
2. Railway → **New Project → Deploy from GitHub repo** → pick the repo.
3. Railway auto-detects Node, runs `npm install`, then `npm start`. No build step.
4. **Settings → Networking → Generate Domain** to get a public URL.
5. Share that URL in the meeting. Done.

(Prefer the CLI? From the project folder: `railway init` then `railway up`.)

## Config

- **Votes per person** — defaults to 5. Change it on Railway with a `VOTE_BUDGET`
  environment variable (Variables tab), or edit the default in `server.js`.
- **The ideas + their starting counts** — edit the `IDEAS` array in `votes.js`
  (`seed` is the pre-meeting vote count).

## Notes

- **Reset** — there's a "reset round" link in the footer; it clears everyone's
  votes back to the seeded counts. Best done before you share the link.
- **One voter = one browser.** Identity is a random id kept in the browser's
  localStorage, so each device gets its own vote budget. Someone on two devices
  counts as two voters — fine for a meeting.
- **Durability** — votes live in the server's memory. They survive for the whole
  meeting but reset if Railway redeploys or restarts the service. For a single
  round that's expected; if you ever need them to persist across restarts, attach
  a Railway Volume and write the store to a file (happy to add that).
