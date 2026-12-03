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
  title: University coursework
  summary: "Done as a pair for my natural language processing course."
  points:
    - { title: "The question", text: "Does the newest AI design always translate best? The coursework asked us to find out with a fair test." }
    - { title: "What I built", text: "Both models are my code, written in PyTorch, including the attention that lets each German word look back at the English." }
    - { title: "A fair test", text: "Each design was trained at several sizes on the same data and scored the same way." }
    - { title: "What I learnt", text: "The score isn't the whole story: reading translations by hand showed meaning errors it misses. And with little data, the older design won." }
  skills: [Experiment design, Error analysis, Teamwork]
demo:
  kind: translation
  title: See it work
  caption: "Pick a sentence and press Translate to watch my winning model write the German."
note: "The attention weights are real, exported from my Bi-LSTM. The example under “What the score missed” is one of five translations supplied with the coursework for us to analyse."
---
