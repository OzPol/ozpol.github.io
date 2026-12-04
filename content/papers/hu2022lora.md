---
published: true
order: 25
title: 'LoRA: Low-Rank Adaptation of Large Language Models'
cardTitle: 'LoRA: Low-rank model adaptation'
dek: 'Train small updates to frozen model weights and reuse the base model across adaptations.'
byline: 'Hu et al.'
venue: 'ICLR'
topics: [ml-systems, optimization]
methods: [linear-algebra]
citation:
  key: hu2022lora
  kind: inproceedings
  authors: ['Edward J. Hu', 'Yelong Shen', 'Phillip Wallis', 'Zeyuan Allen-Zhu', 'Yuanzhi Li', 'Shean Wang', 'Lu Wang', 'Weizhu Chen']
  year: 2022
  publication: 'International Conference on Learning Representations (ICLR)'
  url: 'https://arxiv.org/abs/2106.09685'
resources:
  - {type: repo, label: 'Aashish Dhawan’s LoRA Server', url: 'https://github.com/dhawan98/LoRA-Server'}
---
## Key idea

Train small updates to frozen model weights and reuse the base model across adaptations.

## Evidence and scope

The paper evaluates parameter efficiency and quality with updates expressed as products of low-rank matrices.

## Critical reading

Adapter serving has its own outcomes, including memory and cold or warm switching latency. The linked project demonstrates runtime controls.
