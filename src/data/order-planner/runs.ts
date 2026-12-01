/**
 * Order Planner replay data.
 *
 * A.json, B.json and C.json are the real recorded runs from the Order Planner
 * prototype (its "replay mode" files), copied as-is. All products, prices,
 * stock and customers in them are invented demo data.
 *
 * This file turns each raw recording into the steps the replay shows:
 * plain-English lines for everyone, with the exact tool call and result kept
 * alongside for engineers who open "Show data".
 */
import A from './A.json';
import B from './B.json';
import C from './C.json';

export interface Email {
  id: 'A' | 'B' | 'C';
  /** Short label for the inbox list. */
  label: string;
  /** One line on what this run demonstrates. */
  story: string;
  sender: string;
  subject: string;
  body: string;
}

/** The three emails in the prototype's demo inbox (copied from its data.py). */
export const EMAILS: Email[] = [
  {
    id: 'A',
    label: 'Flooded site',
    story: 'Splits the order across two locations to meet a deadline and a budget.',
    sender: 'Site manager, groundworks firm',
    subject: 'URGENT: flooded site',
    body: "Our site is flooded. Need 2 heavy-duty water pumps, 60 bags of fast-setting cement and whatever you've got cheap to cover the mud. Keep delivery under £200 total, but the pumps must be on site by 8am tomorrow or the job's ruined.",
  },
  {
    id: 'B',
    label: 'Routine order',
    story: 'Handles a simple order in a few steps.',
    sender: 'Office manager, building firm',
    subject: 'Order for Thursday',
    body: 'Hi, could we get 30 lengths of 4x2 timber and 10 bags of fence-post concrete, delivered Thursday morning? Thanks.',
  },
  {
    id: 'C',
    label: 'Pumps first thing',
    story: "Proves the order can't be met as asked, and offers options instead of guessing.",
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

export interface Tick {
  ok: boolean;
  text: string;
}

export type Step =
  | { kind: 'think'; text: string }
  | { kind: 'tool'; label: string; summary: string; raw: string }
  | { kind: 'check'; label: string; ticks: Tick[]; raw: string };

export interface PlanRow {
  item: string;
  qty: number;
  from: string;
  delivery: string;
  arrives: string;
  cost: string;
}
export interface PlanSummary {
  rows: PlanRow[];
  goods: string;
  delivery: string;
  limit: string | null;
  total: string;
}
export interface Result {
  status: 'plan' | 'decision';
  understanding: string;
  assumptions: string[];
  plan: PlanSummary | null;
  options: { label: string; summary: string; plan: PlanSummary }[];
  reply: string;
}
export interface Run {
  email: Email;
  model: string;
  recordedAt: string;
  toolCalls: number;
  steps: Step[];
  result: Result;
}

const LOCATIONS: Record<string, string> = {
  BRANCH: 'Local branch',
  WAREHOUSE: 'Regional warehouse',
};
const SERVICES: Record<string, string> = {
  'VAN-WED': 'Branch van',
  'VAN-THU': 'Branch van',
  'COURIER-OVERNIGHT': 'Overnight courier',
  'COURIER-STANDARD': 'Standard courier',
};

const gbp = (n: number) =>
  '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** "2026-10-28 08:00" -> "08:00"; the recordings all refer to the next day or two. */
const clock = (s: string) => s.slice(-5);
/** "Wed 28 Oct 07:30" -> "Wed 07:30" */
const shortDay = (s: string) => {
  const parts = s.split(' ');
  return parts.length === 4 ? `${parts[0]} ${parts[3]}` : s;
};

const pretty = (call: Json, result: Json) =>
  JSON.stringify({ call, result }, null, 2);

function summariseTool(name: string, args: Json, result: Json): { label: string; summary: string } {
  if (name === 'search_catalog') {
    const matches = (result.matches as { name: string; unit_price: number }[]) ?? [];
    const found = matches.length
      ? matches.map((m) => `${m.name} (${gbp(m.unit_price)})`).join(', ')
      : 'no matches';
    return { label: 'Searched the catalogue', summary: `“${String(args.query)}” → ${found}` };
  }
  if (name === 'get_stock_and_delivery') {
    const locs = (result.locations as { location: string; in_stock: number }[]) ?? [];
    const stock = locs
      .map((l) => `${l.in_stock} at the ${LOCATIONS[l.location]?.toLowerCase() ?? l.location}`)
      .join(', ');
    return { label: 'Checked stock and delivery', summary: `${String(result.name)}: ${stock}` };
  }
  return { label: name, summary: '' };
}

function ticksFor(check: PlanCheck): Tick[] {
  const ticks: Tick[] = [];
  for (const line of check.lines) {
    if (line.meets_deadline !== null && line.needed_by) {
      ticks.push({
        ok: line.meets_deadline,
        text: `${line.name} arrives ${shortDay(line.arrives)}, needed by ${clock(line.needed_by)}`,
      });
    }
  }
  if (check.max_delivery_charge !== null) {
    ticks.push({
      ok: check.delivery_total <= check.max_delivery_charge,
      text: `Delivery ${gbp(check.delivery_total)}, limit ${gbp(check.max_delivery_charge)}`,
    });
  }
  if (check.valid) ticks.push({ ok: true, text: 'Enough stock, and every order cut-off still open' });
  for (const p of check.problems) ticks.push({ ok: false, text: p });
  return ticks;
}

function planSummary(check: PlanCheck): PlanSummary {
  return {
    rows: check.lines.map((l) => ({
      item: l.name,
      qty: l.quantity,
      from: LOCATIONS[l.location] ?? l.location,
      delivery: SERVICES[l.service] ?? l.service,
      arrives: shortDay(l.arrives),
      cost: gbp(l.line_total),
    })),
    goods: gbp(check.goods_total),
    delivery: gbp(check.delivery_total),
    limit: check.max_delivery_charge === null ? null : gbp(check.max_delivery_charge),
    total: gbp(check.grand_total),
  };
}

function toRun(rec: Recording, email: Email): Run {
  const steps: Step[] = [];
  let pending: { name: string; args: Json } | null = null;
  let final: FinalAnswer | null = null;
  let toolCalls = 0;

  for (const ev of rec.events) {
    if (ev.type === 'thought') {
      steps.push({ kind: 'think', text: ev.text });
    } else if (ev.type === 'tool_call') {
      pending = { name: ev.name, args: ev.arguments };
      toolCalls++;
    } else if (ev.type === 'tool_result' && pending) {
      const raw = pretty({ tool: pending.name, arguments: pending.args }, ev.result);
      if (ev.name === 'validate_plan') {
        steps.push({
          kind: 'check',
          label: 'Checked by code',
          ticks: ticksFor(ev.result as unknown as PlanCheck),
          raw,
        });
      } else {
        steps.push({ kind: 'tool', ...summariseTool(ev.name, pending.args, ev.result), raw });
      }
      pending = null;
    } else if (ev.type === 'final') {
      final = ev.answer;
    }
  }
  if (!final) throw new Error(`Recording ${rec.email_id} has no final answer`);

  return {
    email,
    model: rec.model.replace(/^.*\//, ''),
    recordedAt: rec.recorded_at,
    toolCalls,
    steps,
    result: {
      status: final.status === 'plan_proposed' ? 'plan' : 'decision',
      understanding: final.understanding,
      assumptions: final.assumptions,
      plan: final.plan_check ? planSummary(final.plan_check) : null,
      options: final.options.map((o) => ({ label: o.label, summary: o.summary, plan: planSummary(o.check) })),
      reply: final.reply_draft,
    },
  };
}

const RECORDINGS: Record<Email['id'], Recording> = {
  A: A as unknown as Recording,
  B: B as unknown as Recording,
  C: C as unknown as Recording,
};

export const RUNS: Run[] = EMAILS.map((e) => toRun(RECORDINGS[e.id], e));
