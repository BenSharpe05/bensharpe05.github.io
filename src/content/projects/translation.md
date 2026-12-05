---
title: English to German translation
outcome: Tested two AI designs at translating. The older one won
leadTitle: "The lesson: newer isn't always better"
intro: "I compared two AI designs for translating English to German. The older one won."
year: 2026
type: University
order: 3
status: live
stat:
  value: 32.7 vs 28.9
  label: BLEU score, older vs newer design
preview:
  kind: attention
  caption: "My AI translating English into German, one word at a time."
stats:
  - { value: "32.7 vs 28.9", label: "translation score, older vs newer design" }
  - { value: "8", label: "models trained and compared" }
  - { value: "29,000", label: "sentence pairs to learn from" }
tags: [PyTorch, NLP, Machine translation, Attention]
client:
  name: Heriot-Watt University
  about: coursework for my natural language processing (NLP) course
role:
  title: University coursework
  summary: "Done as a pair for my natural language processing course."
  points:
    - { title: "The question", text: "Does the newest AI design always translate best? The coursework asked us to find out with a fair test." }
    - { title: "What I built", text: "Both models are my code, written in PyTorch, including the attention that lets each German word look back at the English." }
    - { title: "A fair test", text: "Each design was trained at several sizes on the same data and scored the same way." }
    - { title: "What I learnt", text: "The score isn't the whole story: reading translations by hand showed meaning errors it misses. And with little data, the older design won." }
  skills: [Experiment design, Error analysis, Teamwork]
build:
  chart: bleu-by-size
  items:
    - { label: "Data", text: "Multi30k: 29,000 English to German pairs of short image captions. Scored with BLEU on the held-out test set." }
    - { label: "Older design", text: "A bidirectional LSTM encoder and an LSTM decoder with dot-product attention, written in PyTorch. Largest size: 512-wide, 21.5M parameters." }
    - { label: "Newer design", text: "A decoder-only Transformer with multi-head causal self-attention, also in PyTorch. Largest size: 12 layers, 12 heads, 20.7M parameters." }
    - { label: "Training", text: "Four sizes of each, 30 epochs at batch size 128, keeping the checkpoint with the best dev loss. The big models overfit early: their best dev loss came at 2,000 to 4,000 steps." }
    - { label: "Why it won", text: "At matched size (about 21M parameters) the Bi-LSTM scored 3.8 BLEU higher. With so little data, its built-in sense of word order beats the Transformer's flexibility." }
demo:
  kind: translation
  title: See it work
  caption: "Pick a sentence and press Translate to watch my winning model write the German."
note: "The attention weights are real, exported from my Bi-LSTM. The example under “What the score missed” is one of five translations supplied with the coursework for us to analyse."
---
