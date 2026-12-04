---
published: true
order: 3
title: Autracoor
dek: Analytical and visual examples on coordinating trajectories through shared space.
label: Research in development
icon: route
topics: [swarms, navigation, optimization, safe-learning]
resources:
  - {type: repo, label: Autracoor repository, url: 'https://github.com/OzPol/autracoor'}
  - {type: simulation, label: Try the crossing model, id: crossing}
---
## Research question

How should moving agents adjust their trajectories when they need the same space at nearly the same time?

## Spatial conflict as a time interval

For vehicle $i$, let $d_i$ be its initial center-to-center distance from the crossing, $\ell_i$ its length, $w_i$ the crossing width projected along its path, and $v_i>0$ its constant speed. The center must travel from $d_i-r_i$ to $d_i+r_i$ while the crossing is occupied, where $r_i=(\ell_i+w_i)/2$.

$$
t_i^{\mathrm{in}}=\frac{d_i-r_i}{v_i},
\qquad
t_i^{\mathrm{out}}=\frac{d_i+r_i}{v_i}.
$$

For a required time margin $\Delta$, either A must clear at least $\Delta$ seconds before B enters, or B must clear at least $\Delta$ seconds before A enters. The chosen order imposes a constraint on the allowed speeds.

## Worked example

Both vehicles initially reach the crossing center at four seconds. B occupies it from 3.5 to 4.5 seconds. Changing A's speed from 6 to 4 m/s shifts its interval to 5–7 seconds, leaving 0.5 seconds of separation. The interactive example holds geometry and B's speed fixed and reports the signed interval gap.

## Research direction

The next step is to choose speeds or braking trajectories that minimize travel delay or energy subject to clearance, actuator limits, and uncertain arrival times. [When does decentralization help?](../synthesis/coordination-and-task-allocation.md) relates the crossing model to information constraints in multi-agent coordination.
