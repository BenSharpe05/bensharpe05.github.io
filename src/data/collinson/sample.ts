/**
 * Invented data for the Purchase order AI page (Collinson Ceramics).
 *
 * NOTHING here comes from Collinson's real orders: the supplier, codes, tiles,
 * prices, customers, hauliers and dates are all made up. The shapes mirror the
 * real system: the AI model pulls the same fields from each purchase order,
 * flags any field it is less than 90% sure of, and each tile line becomes one
 * row in the Loading Planner app.
 */

/** Fields under this confidence go to a person to check. */
export const THRESHOLD = 90;

/** A field the AI reads, with how sure it is (0–100). */
export interface Read {
  value: string;
  score: number;
}

export interface PoLine {
  code: Read;
  description: Read;
  qty: Read;
  value: Read;
}

export interface SamplePo {
  number: Read;
  date: Read;
  supplier: Read;
  supplierAddress: string[];
  operator: Read;
  customerOrder: Read;
  customerEmail: Read;
  haulage: Read;
  load: Read;
  lines: PoLine[];
  total: string;
}

export const SAMPLE_PO: SamplePo = {
  number: { value: '40217', score: 99 },
  date: { value: '02/03/2026', score: 98 },
  supplier: { value: 'Northwind Ceramica', score: 97 },
  supplierAddress: ['Via dei Forni 12', 'Modena, Italy'],
  operator: { value: 'Alex M.', score: 95 },
  customerOrder: { value: 'SO-88213', score: 96 },
  customerEmail: { value: 'jo.customer@example.com', score: 93 },
  haulage: { value: 'Road groupage', score: 94 },
  load: { value: 'Load now', score: 92 },
  lines: [
    {
      code: { value: 'NW-6060-SG', score: 98 },
      description: { value: 'Stone Grey 60×60 Matt Rect', score: 96 },
      qty: { value: '24 CT', score: 97 },
      value: { value: '£1,152.00', score: 98 },
    },
    {
      code: { value: 'NW-3060-IG', score: 97 },
      description: { value: 'Ivory Gloss 30×60 Wall', score: 95 },
      qty: { value: '12 CT', score: 96 },
      value: { value: '£384.00', score: 97 },
    },
    {
      code: { value: 'NW-HEX-CH', score: 94 },
      description: { value: 'Charcoal Hex 20×23 Matt', score: 91 },
      // Smudged on the scan: the model reads 8, the order says 6.
      qty: { value: '8 CT', score: 64 },
      value: { value: '£297.00', score: 95 },
    },
    {
      code: { value: 'NW-TRM-SG', score: 96 },
      description: { value: 'Stone Grey Bullnose Trim', score: 93 },
      qty: { value: '40 PC', score: 95 },
      value: { value: '£180.00', score: 96 },
    },
  ],
  total: '£2,013.00',
};

/* ------------------------------------------------------------------ */
/* The Loading Planner app                                             */
/* ------------------------------------------------------------------ */

/** "Today" inside the demo app, so the dates always make sense. */
export const APP_TODAY = '2026-03-02';

export interface HaulageRule {
  name: string;
  /** Working days from loading instruction to arrival at the warehouse. */
  arrivalDays: number;
  /** Calendar days from arrival to the customer's delivery. */
  customerDays: number;
}

export const HAULAGE: HaulageRule[] = [
  { name: 'Road groupage', arrivalDays: 8, customerDays: 7 },
  { name: 'Road express', arrivalDays: 4, customerDays: 5 },
  { name: 'Sea freight', arrivalDays: 25, customerDays: 7 },
];

export interface PlannerRow {
  id: string;
  po: string;
  product: string;
  qty: string;
  supplier: string;
  haulier: string;
  /** ISO date the loading instruction was sent, if it has been. */
  instruction?: string;
  /** Fields the AI wasn't sure of; the row waits in Manual Review until fixed. */
  check?: { field: string; read: string; options: string[]; correct: string };
  booked?: boolean;
}

/**
 * The planner's starting rows. The sample order's four lines are first; the
 * flagged one waits in Manual Review. The rest fill out the table.
 */
export const PLANNER_ROWS: PlannerRow[] = [
  { id: 'r1', po: '40217', product: 'Stone Grey 60×60 Matt Rect', qty: '24 CT', supplier: 'Northwind Ceramica', haulier: 'Road groupage' },
  { id: 'r2', po: '40217', product: 'Ivory Gloss 30×60 Wall', qty: '12 CT', supplier: 'Northwind Ceramica', haulier: 'Road groupage' },
  {
    id: 'r3',
    po: '40217',
    product: 'Charcoal Hex 20×23 Matt',
    qty: '8 CT',
    supplier: 'Northwind Ceramica',
    haulier: 'Road groupage',
    check: { field: 'Quantity', read: '8 CT', options: ['6 CT', '8 CT', '9 CT'], correct: '6 CT' },
  },
  { id: 'r4', po: '40217', product: 'Stone Grey Bullnose Trim', qty: '40 PC', supplier: 'Northwind Ceramica', haulier: 'Road groupage' },
  { id: 'r5', po: '40198', product: 'Oak Plank 20×120 Porcelain', qty: '30 CT', supplier: 'Larkspur Tiles', haulier: 'Road express', instruction: '2026-02-27' },
  { id: 'r6', po: '40198', product: 'Oak Plank Skirting', qty: '15 PC', supplier: 'Larkspur Tiles', haulier: 'Road express', instruction: '2026-02-27' },
  { id: 'r7', po: '40205', product: 'Terrazzo White 60×60', qty: '18 CT', supplier: 'Bellhaven Stone', haulier: 'Road groupage', instruction: '2026-02-26' },
  { id: 'r8', po: '40209', product: 'Sage Zellige 10×10', qty: '9 CT', supplier: 'Larkspur Tiles', haulier: 'Road groupage', instruction: '2026-02-27' },
  { id: 'r9', po: '40211', product: 'Slate Black 30×60 Riven', qty: '22 CT', supplier: 'Bellhaven Stone', haulier: 'Sea freight', instruction: '2026-02-09' },
];
