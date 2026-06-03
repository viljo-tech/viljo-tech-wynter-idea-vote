// Pure, testable vote logic — no HTTP, no globals.

const IDEAS = [
  { id: '1',  author: 'Viljo',    seed: 2, text: 'Swap the research-focused menu-bar messages for witty compliments to clients.' },
  { id: '2',  author: 'John',     seed: 4, text: 'A Tamagotchi-style AI companion that lives alongside you inside Wynter.' },
  { id: '3',  author: 'Peep',     seed: 0, text: 'Loading-screen mascot \u2014 an insightful fox dancing (or catching chickens) while a test loads.' },
  { id: '4',  author: 'Peep',     seed: 0, text: 'Rename \u201Ccredits\u201D to \u201Cbling\u201D or \u201Ccash money.\u201D' },
  { id: '5',  author: 'Peep',     seed: 1, text: 'Annual \u201CWynter Wrapped\u201D \u2014 shareable per-customer stats: studies run, respondents reached, fastest turnaround, test types.' },
  { id: '6',  author: 'Peep',     seed: 0, text: 'Type \u201Cwinter\u201D in any search box \u2192 a one-time snowfall: \u201CIt\u2019s Wynter, actually.\u201D' },
  { id: '7',  author: 'Peep',     seed: 0, text: '\u201CWynter 8\u201D score across 8 dimensions. A perfect 24/24 fires a rare celebration; weak-across-the-board gets gentle dark humor (\u201CBrutal. But now you know.\u201D) instead of shame.' },
  { id: '8',  author: 'Peep',     seed: 0, text: 'Footer on every page: \u201CPowered by 132,380,000 insights\u201D \u2014 a live count of all participant comments.' },
  { id: '9',  author: 'Peep',     seed: 1, text: 'First completed study unlocks a one-time full-screen moment reinforcing the value prop: \u201CYou just heard from real buyers. Most companies guess.\u201D' },
  { id: '10', author: 'Brooke',   seed: 3, text: 'Replace the plain post-checkout confirmation with an exciting, accomplishment-focused message (Fiverr\u2019s \u201Cproof of doing\u201D vibe): e.g. \u201CYou\u2019re about to wow your team.\u201D' },
  { id: '11', author: 'Darija',   seed: 2, text: 'Same post-checkout focus as Brooke, but a calmer, more relaxed tone.' },
  { id: '12', author: 'Amadeo',   seed: 0, text: 'Section-specific quotes \u2014 e.g. on Test History: \u201CThose who cannot remember the past are condemned to repeat it.\u201D' },
  { id: '13', author: 'Despoina', seed: 4, text: 'Participant-side impact moments \u2014 survey-specific messages after responding (checkout flow vs. messaging test) so participants feel their feedback matters, not lost in a void.' },
];

const SEED = {};
IDEAS.forEach(i => { SEED[i.id] = i.seed; });

function createStore() {
  return {}; // voterId -> { ideaId: count }
}

// Validate + record one voter's full allocation. Returns { ok, error }.
function applyVote(store, voterId, votes, budget) {
  if (!voterId || typeof voterId !== 'string' || typeof votes !== 'object' || votes === null) {
    return { ok: false, error: 'bad request' };
  }
  const clean = {};
  let used = 0;
  for (const i of IDEAS) {
    let n = parseInt(votes[i.id], 10);
    if (!Number.isFinite(n) || n < 0) n = 0;
    if (n > 1) n = 1; // one vote per idea per person — no stacking
    clean[i.id] = n;
    used += n;
  }
  if (used > budget) return { ok: false, error: 'over budget' }; // budget = max number of ideas one person can back
  store[voterId] = clean;
  return { ok: true };
}

function tally(store) {
  const totals = {};
  IDEAS.forEach(i => { totals[i.id] = SEED[i.id]; });
  let voterCount = 0;
  for (const vid in store) {
    const v = store[vid];
    let any = false;
    for (const k in v) {
      if (totals[k] === undefined) continue;
      totals[k] += v[k];
      if (v[k] > 0) any = true;
    }
    if (any) voterCount++;
  }
  return { totals, voterCount };
}

module.exports = { IDEAS, SEED, createStore, applyVote, tally };
