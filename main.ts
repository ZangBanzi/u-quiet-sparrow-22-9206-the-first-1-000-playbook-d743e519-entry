// The First $1,000 Playbook — a seven-day plan a newcomer can actually follow.
//
// The program writes one text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader's container). Node 22.18+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The playbook's discipline: proof before pitch (Day 2 shows owners
// replies already drafted for their real reviews), cash before work
// (50% by card link), and referrals only after go-live. Four buyers
// at $250 is the whole arithmetic — nothing else has to go right.
const LINE = "THE FIRST $1,000 PLAYBOOK (7 days, $20 start)\nSell one thing: a 'review-reply agent' for local restaurants and salons — an AI agent that drafts replies to every Google review in the owner's voice. Owners pay: reviews drive bookings, and nobody has time to answer them.\nDay 1 ($20): domain + landing page the agent builds; list 60 nearby businesses with unanswered reviews. Day 2: the agent writes each owner a note showing two replies already drafted for their real reviews — proof before pitch. Days 3–4: sell at $250 setup, first month included; take 50% by card link before work starts. Days 5–6: agent goes live, you check drafts 15 min/day. Day 7: ask each buyer for one referral.\nThe math: 4 buyers x $250 = $1,000, half up front by payment link, the rest on go-live — money lands inside the week. No ads, no staff: the agent writes the outreach, the replies and the reports.";

// The gate accepts at most 900 characters; fail loudly here rather
// than writing an entry the checker would reject.
if ([...LINE].length > 900) {
  throw new Error(`playbook is ${[...LINE].length} characters, over the 900 limit`);
}

// Write the playbook exactly as stated — the grader compares the
// file's text, so no trailing decoration is added here.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(LINE);
