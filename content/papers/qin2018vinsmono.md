---
published: true
order: 3
title: 'VINS-Mono: A Robust and Versatile Monocular Visual-Inertial State Estimator'
cardTitle: 'VINS-Mono: Visual–inertial estimation'
dek: A camera and IMU estimator with initialization, failure recovery, and global pose-graph correction demonstrated on a micro aerial vehicle.
byline: Qin, Li & Shen
venue: IEEE T-RO
topics: [uav, estimation, navigation, resilience]
methods: [factor-graphs, state-estimation, mathematical-optimization]
keywords: [SLAM, visual inertial odometry, MAV, EuRoC, VIO]
citation:
  key: qin2018vinsmono
  kind: article
  authors: [Tong Qin, Peiliang Li, Shaojie Shen]
  year: 2018
  publication: IEEE Transactions on Robotics
  volume: 34
  number: 4
  pages: 1004--1020
  doi: 10.1109/TRO.2018.2853729
  url: https://arxiv.org/abs/1708.03852
resources:
  - {type: repo, label: Authors’ VINS-Mono implementation, url: 'https://github.com/HKUST-Aerial-Robotics/VINS-Mono'}
---
## Key idea

A monocular camera observes feature motion and the IMU supplies inertial constraints. The system estimates metric motion with tightly coupled optimization and uses revisits to improve global consistency.

## Method and assumptions

A sliding-window estimator combines image feature observations and preintegrated IMU measurements. Initialization resolves quantities such as scale, gravity, and velocity when motion provides sufficient information. Loop detection supports relocalization. Global pose-graph optimization corrects position and yaw while retaining the roll and pitch estimates.

## Reported evidence

The paper presents public-dataset and real-world evaluations plus an onboard closed-loop micro aerial vehicle demonstration. The flight demonstrates estimator integration with a controller under the tested conditions. An evaluation of recovery across visual outage durations would require a controlled degradation protocol.

## Critical reading

Camera–IMU sensing is attractive for a small airframe. Its failure modes are tied to feature quality, exposure, motion, and initialization. A meaningful comparison with lidar–inertial estimation must track the sensor and compute budget, the reference trajectory, and the environmental regimes for each modality.

## Connections and questions

- Compare with [LIO-SAM](shan2020liosam.md) on paired trajectories with common ground truth.
- Which combinations of motion and visual degradation trigger estimator reset? Measure the time to a usable, consistent pose after restart.
