/**
 * Order Planner replay data.
 *
 * A.json, B.json and C.json are the real recorded runs from the Order Planner
 * prototype (its "replay mode" files), copied as-is. All products, prices,
 * stock and customers in them are invented demo data.
 *
 * This file turns each raw recording into what the replay shows: one short
 * plain-English line per step the agent took, and the plan it ended with.
 */
import A from './A.json';
import B from './B.json';
import C from './C.json';

export interface Email {
  id: 'A' | 'B' | 'C';
  /** Short label for the inbox list. */
  label: string;
  /** The outcome in one plain line, shown above the plan. */
  verdict: string;
  sender: string;
  subject: string;
  body: string;
}

/**
 * The three emails in the prototype's demo inbox (copied from its data.py),
 * listed easiest first. `id` is the recording's own letter; `label` is what visitors see.
 */
export const EMAILS: Email[] = [
  {
    id: 'B',
    label: 'Email A (easy)',
    verdict: 'One van on Thursday morning. Done in a few steps.',
    sender: 'Office manager, building firm',
    subject: 'Order for Thursday',
    body: 'Hi, could we get 30 lengths of 4x2 timber and 10 bags of fence-post concrete, delivered Thursday morning? Thanks.',
  },
  {
    id: 'A',
    label: 'Email B (medium)',
    verdict: 'Split across two locations to hit the 8am deadline and stay under budget.',
    sender: 'Site manager, groundworks firm',
    subject: 'URGENT: flooded site',
    body: "Our site is flooded. Need 2 heavy-duty water pumps, 60 bags of fast-setting cement and whatever you've got cheap to cover the mud. Keep delivery under £200 total, but the pumps must be on site by 8am tomorrow or the job's ruined.",
  },
  {
    id: 'C',
    label: 'Email C (hard)',
    verdict: "Only 6 pumps exist, so it can't be done as asked. It gives two options instead of guessing.",
    sender: 'Site manager, construction firm',
    subject: 'Pumps needed first thing',
    body: "Need 8 heavy-duty water pumps on site by 8am tomorrow. Delivery can't cost more than £100.",
  },
];

/* ---------- Raw recording shapes (only the fields the replay reads) ---------- */

type Json = Record<string, unknown>;

interface CheckLine {
  sku: string;
  name: string;
  quantity: number;
  location: string;
  service: string;
  arrives: string;
  needed_by: string | null;
  meets_deadline: boolean | null;
  line_total: number;
}
interface PlanCheck {
  valid: boolean;
  problems: string[];
  lines: CheckLine[];
  shipments: { service: string; location: string; arrives: string; charge: number; carries: string[] }[];
  goods_total: number;
  delivery_total: number;
  max_delivery_charge: number | null;
  grand_total: number;
}
interface FinalAnswer {
  status: 'plan_proposed' | 'needs_decision' | string;
  understanding: string;
  assumptions: string[];
  plan_check?: PlanCheck;
  options: { label: string; summary: string; check: PlanCheck }[];
  reply_draft: string;
}
type RawEvent =
  | { type: 'thought'; text: string }
  | { type: 'tool_call'; name: string; arguments: Json }
  | { type: 'tool_result'; name: string; result: Json }
  | { type: 'final'; answer: FinalAnswer; tool_calls?: number };

interface Recording {
  email_id: string;
  model: string;
  recorded_at: string;
  events: RawEvent[];
}

/* ---------- What the replay shows ---------- */

export interface Step {
  kind: 'read' | 'tool' | 'check' | 'done';
  text: string;
}
export interface Tick {
  ok: boolean;
  text: string;
}
export interface PlanSummary {
  rows: { item: string; qty: number; detail: string; cost: string }[];
  delivery: string;
  total: string;
  ticks: Tick[];
}
export interface Run {
  email: Email;
  steps: Step[];
  status: 'plan' | 'decision';
  plan: PlanSummary | null;
  options: { label: string; plan: PlanSummary }[];
}

const LOCATIONS: Record<string, string> = { BRANCH: 'branch', WAREHOUSE: 'warehouse' };
const SERVICES: Record<string, string> = {
  'VAN-WED': 'van',
  'VAN-THU': 'van',
  'COURIER-OVERNIGHT': 'overnight courier',
  'COURIER-STANDARD': 'standard courier',
};

const gbp = (n: number) =>
  '£' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
/** "Wed 28 Oct 07:30" -> "Wed 07:30" */
const shortDay = (s: string) => {
  const p = s.split(' ');
  return p.length === 4 ? `${p[0]} ${p[3]}` : s;
};
/** "Rapid-set cement, 25 kg bag" -> "Rapid-set cement"; "Tarpaulin, economy, 4 x 3 m" -> "Tarpaulin, economy" */
const shortName = (s: string) => {
  const p = s.split(',').map((x) => x.trim());
  return p.length >= 3 ? `${p[0]}, ${p[1]}` : p[0]!;
};

function summarise(check: PlanCheck, ask: Ask): PlanSummary {
  const ticks: Tick[] = [];
  const customerLimit = ask.budget;
  // Judge against the customer's own deadline, not the one the agent tried for an option.
  const timed = check.lines.filter((l) => l.needed_by);
  if (ask.deadline && timed.length) {
    const late = timed.find((l) => l.arrives.slice(-5) > ask.deadline!.by);
    ticks.push(
      late
        ? { ok: false, text: `Arrives ${late.arrives.slice(-5)}, after ${ask.deadline.label}` }
        : { ok: true, text: `Arrives ${ask.deadline.label === '8am' ? 'before 8am' : ask.deadline.label}` },
    );
  }
  if (customerLimit !== null) {
    const ok = check.delivery_total <= customerLimit;
    ticks.push({ ok, text: `Delivery ${gbp(check.delivery_total)}, ${ok ? 'within' : 'over'} the ${gbp(customerLimit)} budget` });
  }
  return {
    rows: check.lines.map((l) => ({
      item: shortName(l.name),
      qty: l.quantity,
      detail: `${LOCATIONS[l.location] ?? l.location}, ${SERVICES[l.service] ?? l.service}, ${shortDay(l.arrives)}`,
      cost: gbp(l.line_total),
    })),
    delivery: gbp(check.delivery_total),
    total: gbp(check.grand_total),
    ticks,
  };
}

function toRun(rec: Recording, email: Email, ask: Ask): Run {
  const steps: Step[] = [{ kind: 'read', text: 'Read the email' }];
  let final: FinalAnswer | null = null;
  for (const ev of rec.events) {
    if (ev.type === 'tool_result') {
      const r = ev.result;
      if (ev.name === 'search_catalog') steps.push({ kind: 'tool', text: `Searched “${String(r.query)}”` });
      else if (ev.name === 'get_stock_and_delivery')
        steps.push({ kind: 'tool', text: `Checked stock: ${shortName(String(r.name)).toLowerCase()}` });
      else if (ev.name === 'validate_plan')
        steps.push({ kind: 'check', text: r.valid ? 'Plan checked by code ✓' : 'Plan checked by code ✕' });
    } else if (ev.type === 'final') {
      final = ev.answer;
    }
  }
  if (!final) throw new Error(`Recording ${rec.email_id} has no final answer`);
  const isPlan = final.status === 'plan_proposed';
  // When the agent offers options, each check is one option: say which, so two
  // identical "Plan checked" lines don't read as a glitch.
  const checks = steps.filter((s) => s.kind === 'check');
  if (!isPlan && checks.length > 1)
    checks.forEach((s, i) => (s.text = s.text.replace('Plan checked', `Option ${i + 1} checked`)));
  steps.push({ kind: 'done', text: isPlan ? 'Plan ready for approval' : 'Options ready for a colleague' });
  return {
    email,
    steps,
    status: isPlan ? 'plan' : 'decision',
    plan: final.plan_check ? summarise(final.plan_check, ask) : null,
    options: final.options.map((o) => ({ label: o.label, plan: summarise(o.check, ask) })),
  };
}

const RECORDINGS: Record<Email['id'], Recording> = {
  A: A as unknown as Recording,
  B: B as unknown as Recording,
  C: C as unknown as Recording,
};
/** What each customer actually asked for (from the emails above). */
interface Ask {
  budget: number | null;
  deadline: { by: string; label: string } | null;
}
const ASKS: Record<Email['id'], Ask> = {
  A: { budget: 200, deadline: { by: '08:00', label: '8am' } },
  B: { budget: null, deadline: { by: '12:00', label: 'Thursday morning' } },
  C: { budget: 100, deadline: { by: '08:00', label: '8am' } },
};

export const RUNS: Run[] = EMAILS.map((e) => toRun(RECORDINGS[e.id], e, ASKS[e.id]));
