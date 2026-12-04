---
published: true
order: 1
title: 'LIO-SAM: Tightly-coupled Lidar Inertial Odometry via Smoothing and Mapping'
cardTitle: 'LIO-SAM: Lidar–inertial odometry'
dek: A factor-graph architecture for combining lidar and IMU measurements with global corrections when they become available.
byline: Shan et al.
venue: IEEE/RSJ IROS
topics: [estimation, navigation]
methods: [factor-graphs, state-estimation, mathematical-optimization]
keywords: [SLAM, lidar, IMU, loop closure, GPS, sensor fusion]
citation:
  key: shan2020liosam
  kind: inproceedings
  authors: [Tixiao Shan, Brendan Englot, Drew Meyers, Wei Wang, Carlo Ratti, Daniela Rus]
  year: 2020
  publication: 2020 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)
  pages: 5135--5142
  doi: 10.1109/IROS45743.2020.9341176
  url: https://arxiv.org/abs/2007.00258
resources:
  - {type: repo, label: Authors’ implementation, url: 'https://github.com/TixiaoShan/LIO-SAM'}
  - {type: dataset, label: Sample datasets, url: 'https://github.com/TixiaoShan/LIO-SAM#sample-datasets'}
  - {type: youtube, label: Authors’ LIO-SAM demonstration, id: A0H8CoORZJU}
---
## Key idea

Keep recent scan matching local and let the factor graph reconcile the longer trajectory as additional constraints arrive. IMU preintegration helps de-skew lidar scans and initialize registration. Lidar estimates in turn help the estimator track IMU bias.

## Method and assumptions

The graph incorporates inertial, lidar odometry, GPS, and loop-closure factors. Keyframes and a bounded local set of scans limit registration work. The data require synchronized sensors, usable lidar geometry, and a calibrated sensor setup. GPS and loop closures are opportunistic sources of correction.

## Reported evidence

On the Park dataset the authors report translation RMSE against the GPS trajectory in `IV-F, Table III, excluding vertical error. These runs share the dataset and reference.

| Configuration | RMSE (m) | Constraints in the graph |
|---|---:|---|
| LIO-odom | 23.96 | Lidar and IMU |
| LIO-GPS | 1.09 | LIO-odom with GPS |
| LIO-SAM | 0.96 | GPS and loop closures |

The paper reports separate return-to-start errors in Table II. End-point agreement and trajectory-wide error measure different behavior.

## Critical reading

On this run the largest change in GPS-referenced horizontal RMSE accompanies the addition of GPS. The paper also uses GPS as the evaluation reference, so this metric cannot independently establish the benefit of using GPS. Evaluating each configuration against an independent trajectory would test that claim more directly. Loop closure can also correct altitude drift, which the Table III metric excludes.

## Connections and questions

- [LVI-SAM](shan2021lvisam.md) adds a visual–inertial subsystem that exchanges depth and motion information with the lidar subsystem.
- [iSAM2](kaess2012isam2.md) explains the incremental solver used beneath the application.
- [VINS-Mono](qin2018vinsmono.md) offers a camera–IMU comparison with different observability and sensing assumptions.
- How does estimation error change with the duration of GPS unavailability and the density of valid revisits? Report horizontal and vertical error separately.
