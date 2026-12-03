/**
 * Results from Ben's NLP coursework (English to German, Multi30k), copied from
 * the submitted answers. Results only: the coursework code and models stay private.
 */

export const BLEU_MAX = 40;

export interface Model {
  id: 'lstm' | 'transformer';
  name: string;
  /** How it reads, in plain words. */
  how: string;
  /** Size and type, for engineers. */
  spec: string;
  /** Test BLEU of the best (x-large) size. */
  bleu: number;
  win?: boolean;
}

export const MODELS: Model[] = [
  {
    id: 'lstm',
    name: 'Older design (Bi-LSTM, 2014)',
    how: 'The standard for translation before Transformers. Reads the whole English sentence first, then writes the German, looking back at the English for each word.',
    spec: 'Seq2seq + attention · 21.5M parameters',
    bleu: 32.71,
    win: true,
  },
  {
    id: 'transformer',
    name: 'Newer design (Transformer, 2017)',
    how: 'The design behind ChatGPT. Reads and writes in one stream, where each word can only see the words before it.',
    spec: 'Decoder-only · 20.7M parameters',
    bleu: 28.94,
  },
];

/**
 * One of the five error-analysis examples. The model outputs were supplied with
 * the coursework; the analysis is Ben and his partner's. The Transformer
 * changed two words: one a fine synonym, one that reverses the meaning. BLEU
 * only counts matching words, so it marks both down the same.
 */
export interface Word {
  w: string;
  /** fine: different word, same meaning. wrong: changes the meaning. */
  mark?: 'fine' | 'wrong';
  /** Plain-English meaning of the AI's word and of the human's word, shown under a difference. */
  gloss?: [string, string];
}

export const MISS = {
  en: 'Two boys are lying in the grass and are looking up.',
  model: 'Transformer',
  out: [
    { w: 'Zwei' }, { w: 'Jungen' }, { w: 'liegen' }, { w: 'im' }, { w: 'Gras' }, { w: 'und' },
    { w: 'blicken', mark: 'fine', gloss: ['looking', 'looking'] },
    { w: 'nach' },
    { w: 'unten', mark: 'wrong', gloss: ['down', 'up'] },
  ] as Word[],
  /** The human translation, word for word in line with `out`. */
  ref: ['Zwei', 'Jungen', 'liegen', 'im', 'Gras', 'und', 'schauen', 'nach', 'oben'],
};

/**
 * Test BLEU at every size both designs were trained at (same data, same scoring),
 * from the submitted answers' results tables. Shows the "fair test" behind the headline.
 */
export const SIZES: { size: string; lstm: { bleu: number; params: string }; transformer: { bleu: number; params: string } }[] = [
  { size: 'Small', lstm: { bleu: 1.32, params: '0.4M' }, transformer: { bleu: 10.91, params: '0.5M' } },
  { size: 'Medium', lstm: { bleu: 24.01, params: '1.6M' }, transformer: { bleu: 25.07, params: '2.1M' } },
  { size: 'Large', lstm: { bleu: 29.4, params: '3.6M' }, transformer: { bleu: 27.6, params: '8.5M' } },
  { size: 'X-large', lstm: { bleu: 32.71, params: '21.5M' }, transformer: { bleu: 28.94, params: '20.7M' } },
];
