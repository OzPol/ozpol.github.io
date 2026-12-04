---
published: true
order: 4
title: When does decentralization help?
dek: Separate formation, assignment, and shared-space clearance by asking what each agent can observe, decide, and communicate.
topics: [swarms, navigation, optimization]
resources:
  - {type: simulation, label: Explore the shared crossing, id: crossing}
---
## Which decision belongs to the agent?

| Coordination problem | Information available | Outcome |
|---|---|---|
| [Flocking](../papers/olfatisaber2006flocking.md) | Neighbor states or local relative measurements | Cohesive motion with spacing and velocity agreement |
| [Multi-robot task allocation](../papers/gerkey2004allocation.md) | Task requirements, eligibility, and a utility model | Assignment quality and time to adapt after a change |
| [Collective shape formation](../papers/rubenstein2014swarm.md) | Local messages and a shared target shape | Completion time, final geometry, and variation across runs |
| [Shared crossing](../projects/autracoor.md) | Estimates of crossing occupancy and arrival times | Clearance margin, waiting time, and feasibility |

## What could explain a difference?

Compare a centralized scheduler and policies with local estimates on the same tasks. Vary message delay and update rate independently, then repeat with an unavailable agent. Log whether the policy fails because required information never arrived, because the optimization missed a feasible schedule, or because the agent could not execute the selected action. Compare margin and delay together before choosing a policy.
