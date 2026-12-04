---
published: true
order: 12
title: From route search to swarm coverage
dek: Choose comparisons by the decisions the agents make, the information available to them, and the outcome that counts as success.
topics: [navigation, swarms, optimization, estimation]
---
## Which decision are you testing?

| Decision | Papers | Conditions to hold fixed |
|---|---|---|
| Choose or repair a single route | [A*](../papers/hart1968astar.md), [D* Lite](../papers/koenig2002dstarlite.md), [RRT*](../papers/karaman2011rrtstar.md) | Map, motion model, cost, and compute budget |
| Account for time-varying occupancy | [SIPP](../papers/phillips2011sipp.md), [DynaBARN](../papers/nair2022dynabarn.md) | Obstacle motion, predictability, and clearance margins |
| Schedule multiple agents or avoid immediate conflicts | [CBS](../papers/sharon2015cbs.md), [MAPF variants](../papers/stern2019mapf.md), [ORCA](../papers/vandenberg2011orca.md) | Shared-space conflicts, communication, and objective |
| Assign tasks and adapt coverage | [Hungarian method](../papers/kuhn1955assignment.md), [Task allocation taxonomy](../papers/gerkey2004allocation.md), [Coverage control](../papers/cortes2004coverage.md) | Eligibility, team size, cost model, and required sensing coverage |
| Agree on information or sustain collective motion | [Consensus](../papers/olfatisaber2007consensus.md), [Flocking](../papers/olfatisaber2006flocking.md), [Collective assembly](../papers/rubenstein2014swarm.md) | Sensing radius, graph connectivity, delays, and agent failures |

## Use the benchmarks to test a specific claim

[BARN](../papers/perille2020barn.md) and the [BARN Challenge](../papers/xiao2022barnchallenge.md) connect constrained navigation in simulation to physical runs. [DynaBARN](../papers/nair2022dynabarn.md) adds obstacle motion. The [crowd-navigation study](../papers/alexander2025crowdnav.md) gives a learning-based comparison under its own simulated conditions. [Navigation policy transfer](navigation-policy-transfer.md) defines a paired test that isolates motion from layout.

## Apply the distinctions to Autracoor

In [Autracoor](../projects/autracoor.md), a single crossing exposes a difference between planning a conflict-free schedule and reacting to another vehicle’s changing state. Start with the known-arrival case, then vary the arrival-time error and the communication delay separately. Measure clearance, time lost, and completed crossings under the same scenario set.
