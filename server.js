const express = require('express');
const path = require('path');
const { IDEAS, createStore, applyVote, tally } = require('./votes');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// How many votes each person gets. Override on Railway with a VOTE_BUDGET env var.
const VOTE_BUDGET = parseInt(process.env.VOTE_BUDGET || '5', 10);

// In-memory store: voterId -> { ideaId: count }. Each voter only writes their
// own entry, so concurrent voters never clobber each other. State lives for the
// life of the process — fine for a single meeting; resets on redeploy/restart.
let store = createStore();

function stateBody() {
  const { totals, voterCount } = tally(store);
  return { ideas: IDEAS, totals, voterCount, budget: VOTE_BUDGET };
}

app.get('/api/state', (req, res) => res.json(stateBody()));

app.post('/api/vote', (req, res) => {
  const { voterId, votes } = req.body || {};
  const result = applyVote(store, voterId, votes, VOTE_BUDGET);
  if (!result.ok) return res.status(400).json({ error: result.error });
  res.json(stateBody());
});

app.post('/api/reset', (req, res) => {
  store = createStore();
  res.json(stateBody());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Wynter idea vote listening on ' + PORT));
