/**
 * The invented orders for the Collinson Ceramics demo ("Follow one order").
 *
 * Everything here is made up: the supplier, tiles, order numbers, customer and
 * dates. Nothing comes from Collinson's real data. The steps mirror what the
 * real system does with each order:
 *  1. a trained Azure AI model reads the supplier's PDF and scores each field;
 *  2. any field under 90% confidence goes to a person to check in the app;
 *  3. each tile line becomes a row in the tracker;
 *  4. when the loading instruction is sent, arrival and delivery dates are
 *     worked out from the haulier's lead times (working days, weekends skipped);
 *  5. the customer is emailed at each milestone.
 *
 * Dates: instruction sent Thu 5 Mar; +8 working days by road = Tue 17 Mar
 * (w/c 16 Mar); +7 calendar days for the customer = Tue 24 Mar.
 */

/** The confidence below which a field goes to a person to check. */
export const THRESHOLD = 90;

export interface OrderLine {
  product: string;
  qty: string;
}

export interface Field {
  name: string;
  value: string;
  /** How sure the AI model is, 0–100. */
  score: number;
}

export interface TrackStep {
  when: string;
  text: string;
  /** An automatic email to the customer sent at this step, if any. */
  email?: string;
}

export interface Order {
  id: string;
  /** Tab label, easiest first, e.g. "Order A (clean)". */
  label: string;
  /** Makes the PDF look like a poor scan. */
  blurry: boolean;
  supplier: string;
  number: string;
  haulier: string;
  lines: OrderLine[];
  fields: Field[];
  /** What the person typed in when they checked a flagged field. */
  fix?: string;
  track: TrackStep[];
  /** One line summing up the run. */
  outcome: string;
}

const track = (rows: number): TrackStep[] => [
  { when: 'Mon 2 Mar', text: `Added to the tracker, ${rows} rows`, email: 'Your order is placed with the supplier.' },
  { when: 'Tue 3 Mar', text: 'Supplier confirms the order', email: 'The supplier has confirmed your tiles.' },
  {
    when: 'Thu 5 Mar',
    text: 'Loading instruction sent, dates worked out',
    email: 'Your tiles should be with you by Tue 24 Mar.',
  },
  { when: 'Tue 17 Mar', text: 'Arrives at the warehouse', email: 'Your tiles are in. Ready when you are.' },
];

export const ORDERS: Order[] = [
  {
    id: 'a',
    label: 'Order A (clean)',
    blurry: false,
    supplier: 'Northwind Ceramica',
    number: 'PO 10482',
    haulier: 'Road, 8 working days',
    lines: [
      { product: 'Stone Grey 60×60 Matt', qty: '24 boxes' },
      { product: 'Ivory Gloss 30×60', qty: '12 boxes' },
    ],
    fields: [
      { name: 'Supplier', value: 'Northwind Ceramica', score: 99 },
      { name: 'Order no.', value: 'PO 10482', score: 98 },
      { name: 'Products', value: '2 lines', score: 96 },
      { name: 'Quantities', value: '24, 12 boxes', score: 97 },
      { name: 'Haulier', value: 'Road', score: 94 },
    ],
    track: track(2),
    outcome: 'From PDF to customer email with no typing at all.',
  },
  {
    id: 'b',
    label: 'Order B (blurry scan)',
    blurry: true,
    supplier: 'Northwind Ceramica',
    number: 'PO 10517',
    haulier: 'Road, 8 working days',
    lines: [
      { product: 'Sand Beige 45×90 Matt', qty: '18 boxes' },
      { product: 'Charcoal Hex 20×23', qty: '6 boxes' },
    ],
    fields: [
      { name: 'Supplier', value: 'Northwind Ceramica', score: 98 },
      { name: 'Order no.', value: 'PO 10517', score: 95 },
      { name: 'Products', value: '2 lines', score: 92 },
      { name: 'Quantities', value: '18, 8? boxes', score: 64 },
      { name: 'Haulier', value: 'Road', score: 93 },
    ],
    fix: 'A person checks the scan: 6 boxes, not 8',
    track: track(2),
    outcome: 'One unsure number checked by a person. The rest is automatic.',
  },
];
