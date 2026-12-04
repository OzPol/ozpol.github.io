---
published: true
order: 1.1
title: 'LVI-SAM: Tightly-coupled Lidar-Visual-Inertial Odometry via Smoothing and Mapping'
cardTitle: 'LVI-SAM: Lidar–visual–inertial odometry'
dek: A factor-graph estimator in which lidar supplies visual feature depth and visual motion helps initialize lidar scan matching.
byline: Shan et al.
venue: IEEE ICRA
topics: [estimation, navigation]
methods: [factor-graphs, state-estimation, mathematical-optimization]
keywords: [LVISAM, SLAM, lidar, camera, IMU, sensor fusion, depth association, loop closure, Handheld]
citation:
  key: shan2021lvisam
  kind: inproceedings
  authors: [Tixiao Shan, Brendan Englot, Carlo Ratti, Daniela Rus]
  year: 2021
  publication: 2021 IEEE International Conference on Robotics and Automation (ICRA)
  pages: 5692--5698
  doi: 10.1109/ICRA48506.2021.9561996
  url: https://arxiv.org/abs/2104.10831
resources:
  - {type: repo, label: Authors’ implementation and datasets, url: 'https://github.com/TixiaoShan/LVI-SAM'}
---
## Key idea

Camera and lidar can each supply information that the other estimator lacks. LVI-SAM couples visual–inertial and lidar–inertial estimators. Lidar supplies depth for visual features, while visual odometry supplies an initial motion estimate for scan matching.

## Method and assumptions

The visual subsystem tracks features across images and associates some features with depth from the lidar point cloud. The lidar subsystem uses the visual motion estimate to initialize registration when it is available. Visual observations also help propose loop closures, which are refined with lidar before updating the map. The approach depends on accurate calibration and timing between the camera, lidar, and IMU.

## Reported evidence

In the authors’ GPS-denied Urban loop, enabling lidar-derived visual feature depth reduced end-to-end translation error from **239.19 m to 142.12 m**, with lidar scan matching disabled in both runs. The full LVI-SAM configuration recorded **0.28 m** on the same endpoint metric. The source is [Section III-A, Table I](https://arxiv.org/pdf/2104.10831#page=5).

## Critical reading

The endpoint error measures return to the start and can miss drift along the route. The full configuration enables multiple mechanisms, so the A1 pair is the cleaner comparison for the effect of feature depth. For a trajectory-wide assessment, report error against an independent reference and annotate intervals with weak visual features or weak lidar geometry.

## Connections and questions

- [LIO-SAM](shan2020liosam.md) gives the lidar–IMU baseline architecture.
- [iSAM2](kaess2012isam2.md) explains incremental smoothing when new factors arrive, including loop closures.
- On the Handheld dataset, which trajectory segments benefit from visual depth or a visual registration prior? Paired runs with the same time alignment and evaluation windows could separate those effects.
