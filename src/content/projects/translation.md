---
title: English to German translation
outcome: Tested two AI designs at translating. The older one won
leadTitle: I compared two AI designs for translating English to German. The older one won.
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
tags: [PyTorch, NLP, Machine translation, Attention]
client:
  name: Heriot-Watt University
  about: coursework for my natural language processing (NLP) course
role:
  summary: "University coursework, done as a pair."
  points:
    - { title: "Built both designs", text: "Wrote both AI models in PyTorch, including the attention that links each German word to the English." }
    - { title: "Ran a fair test", text: "Trained each design at several sizes on the same data and scored them the same way." }
    - { title: "Read past the score", text: "Checked translations by hand and found meaning errors the score misses." }
    - { title: "What I learnt", text: "Newer isn't always better. With little data, the older design won." }
  skills: [Experiment design, Error analysis, Teamwork]
demo:
  kind: translation
  title: See it work
  caption: "Pick a sentence and press Translate to watch my winning model write the German."
note: "The attention weights are real, exported from my Bi-LSTM. The example under “What the score missed” is one of five translations supplied with the coursework for us to analyse."
---
