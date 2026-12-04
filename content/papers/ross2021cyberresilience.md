---
published: true
order: 4
title: 'Developing Cyber-Resilient Systems: A Systems Security Engineering Approach'
cardTitle: 'NIST framework for cyber resilience'
dek: A systems-engineering reference for tracing cyber resilience objectives to the functions a mission depends on.
byline: Ross et al.
venue: NIST SP 800-160 Vol. 2 Rev. 1
topics: [cyber-resilience, cybersecurity]
methods: [resilience-measurement]
keywords: [cyber resilience, mission assurance, recovery, security engineering]
citation:
  key: ross2021cyberresilience
  kind: techreport
  authors: [Ronald S. Ross, Victoria Yan Pillitteri, Richard Graubart, Deborah Bodeau, Rosalie McQuaid]
  year: 2021
  publication: NIST Special Publication 800-160 Volume 2 Revision 1
  institution: National Institute of Standards and Technology
  number: SP 800-160 Vol. 2 Rev. 1
  doi: 10.6028/NIST.SP.800-160v2r1
  url: https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final
---
## Key idea

Characterize whether a system can anticipate adverse conditions, sustain its mission through disruption, restore capability, and adapt. Start with the functions the mission requires, then trace those requirements to practical engineering choices.

## Framework and assumptions

The publication organizes cyber resilience by goals, objectives, techniques, approaches, and design principles. Technique selection depends on system architecture, mission priorities, and operating conditions.

## Evidence and applicability

This is engineering guidance. For a quantitative evaluation, define a disturbance, the minimum acceptable mission capability, a measurement interval, and a recovery condition. Examples of measurable outcomes include time below the mission threshold, time to restoration, and cost of sustaining redundant capability.

## Critical reading

A control inventory records what exists. A mission test records which functions still work and for how long. Shared dependencies are a useful comparison variable because two redundant subsystems can rely on the same infrastructure.

## Connections and questions

What minimum service level should count as success for a navigation mission during degraded sensing? An estimator's relocalization time could be one input alongside mission completion and availability.
