---
title: English to German translation
outcome: My older-style model beat a Transformer at translating English to German
year: 2026
type: University
order: 3
status: live
stat:
  value: 32.7 vs 28.9
  label: BLEU, Bi-LSTM vs Transformer
preview:
  kind: attention
  caption: "Which English word each German word looked at."
tags: [PyTorch, NLP, Machine translation, Attention]
facts:
  - { label: "For", value: "NLP coursework, Heriot-Watt" }
  - { label: "Team", value: "I wrote all the code; my partner and I wrote the analysis together" }
demo:
  kind: translation
  title: See it work
  caption: "Pick a sentence and press Translate to watch my Bi-LSTM write the German, one word at a time."
note: "The attention weights are real, exported from my Bi-LSTM. The example under “What the score missed” is one of five translations supplied with the coursework for us to analyse."
---
