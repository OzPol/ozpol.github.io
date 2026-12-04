---
published: true
order: 2
title: Quadrotor Model Predictive Control
cardTitle: Quadrotor MPC
dek: Simulation of circular, helical, and figure-eight trajectories with a constrained quadrotor controller.
label: Control simulation
icon: uav
topics: [uav, estimation, optimization]
resources:
  - type: animation
    label: Figure-eight flight simulation
    file: quadcopter-figure-eight.mp4
    poster: quadcopter-figure-eight.webp
    caption: The simulated quadrotor tracks a three-dimensional figure-eight reference. The trace shows the simulated trajectory as the vehicle progresses through the two lobes.
  - {type: repo, label: Quadrotor MPC repository, url: 'https://github.com/OzPol/mpc-quadcopter-uav'}
  - {type: link, label: State-space formulation, url: 'https://github.com/OzPol/mpc-quadcopter-uav/blob/main/Formulation.md'}
figure:
  src: quadcopter-altitude.png
  alt: Altitude reference and simulated altitude over time for a figure-eight quadrotor trajectory.
  caption: Figure-eight altitude tracking from the repository’s Python simulation.
---
## Research question

How well does a linearized quadrotor model track spatial trajectories subject to input and state constraints?

## Implementation

The project contains a Python/CVXPY simulation and a MATLAB MPC Toolbox baseline. The Python model uses twelve states for position, velocity, attitude, and angular rate. The repository includes multiple references and saves diagnostic plots and flight animations.

## What the outputs show

The altitude plot documents one simulated trajectory. A controller comparison needs a common sample interval, reference, limits, and error definition. An evaluation can report position error, actuator use, constraint violations, and solve time.

[Constrained MPC stability and optimality](../papers/mayne2000mpc.md) gives conditions for drawing closed-loop conclusions from a specified formulation.
