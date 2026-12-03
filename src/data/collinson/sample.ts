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
