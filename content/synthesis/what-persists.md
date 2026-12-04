---
published: true
order: 3
title: What persists when a system is disturbed?
dek: Ecological resilience, biological robustness, and engineered mission resilience measure different kinds of persistence.
topics: [resilience, ecological, biological, cyber-resilience, social-resilience, engineered-resilience]
---
## Start with the function

Holling separates persistence from how quickly a variable returns to equilibrium. Kitano asks how living systems maintain particular functions under perturbation. In engineered systems, the corresponding first question is which services or mission functions have to survive, at what performance, and over what time window.

| Context | What persists | What to measure |
|---|---|---|
| [Ecological systems](../papers/holling1973resilience.md) | A regime sustained by relationships among populations, resources, and feedback loops | Disturbance magnitude tolerated before regime change, plus return time under smaller disturbances |
| [Biological systems](../papers/kitano2004robustness.md) | A specified function such as regulation despite variation | Output sensitivity under specified perturbations and trade-offs across conditions |
| [Social systems](../papers/adger2000socialresilience.md) | A community’s capacity to cope and adapt | Access to resources, effects on different groups, and response over time |
| [Engineered mission systems](../papers/ross2021cyberresilience.md) | Delivery of a named service with bounded degradation | Minimum service level, duration below threshold, dependencies lost, and time to recover |

## How far does the analogy go?

A forest can settle into a different stable regime. A control loop can stay stable and still fail its tracking specification. A network can retain many reachable nodes while a critical function drops out. In each case, the state representation determines what we can observe about persistence. The thresholds depend on the domain and the disturbance.

## A testable question

For [CyberGator](../projects/cybergator.md), compare two designs with similar recovery time under one disturbance but different reserves under a second. Track the fraction of required functions delivered over time, then vary one dependency or recovery rule at a time. That separates a fast rebound in one run from persistence across a specified disturbance family.
