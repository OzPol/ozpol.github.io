---
published: true
order: 5
title: Factor Graphs for Robot Perception
dek: A survey of sparse probabilistic modeling and inference for estimation problems that combine many measurements.
byline: Dellaert & Kaess
venue: Foundations and Trends in Robotics
topics: [estimation, navigation, optimization]
methods: [graph-theory, linear-algebra, mathematical-optimization, state-estimation, factor-graphs]
keywords: [factor graphs, SLAM, optimization, sparse linear algebra, smoothing]
citation:
  key: dellaert2017factorgraphs
  kind: article
  authors: [Frank Dellaert, Michael Kaess]
  year: 2017
  publication: Foundations and Trends in Robotics
  volume: 6
  number: 1-2
  pages: 1--139
  doi: 10.1561/2300000043
  url: https://www.cs.cmu.edu/~kaess/pub/Dellaert17fnt.html
resources:
  - {type: repo, label: GTSAM implementation, url: 'https://github.com/borglab/gtsam'}
  - {type: simulation, label: Try the sensor-fusion example, id: fusion}
---
## Key idea

A factor graph makes explicit which measurements constrain which state variables. In Gaussian least squares, a factor contributes a weighted residual, where the covariance expresses how much uncertainty the measurement contributes.

## Method and assumptions

The survey connects graph representations to sparse optimization, variable elimination, and incremental inference. In the scalar case, for two independent measurements $z_i$ of state $x$ with standard deviations $\sigma_i$, the estimate minimizes:

$$
\hat{x} = \underset{x}{\arg\min}\;\sum_{i=1}^{2}\frac{(x-z_i)^2}{\sigma_i^2}.
$$

The following example uses measurements in meters. It uses an uninformative prior and independent Gaussian observation errors.

```python
from math import sqrt

z = [2.0, 6.0]
sigma = [0.8, 1.2]
precision = [1 / s**2 for s in sigma]
total_precision = sum(precision)
estimate = sum(w * zi for w, zi in zip(precision, z)) / total_precision
fused_sigma = sqrt(1 / total_precision)

print(f"{estimate:.2f} ± {fused_sigma:.2f} m")  # 3.23 ± 0.67 m
```

## Evidence and applicability

Elimination order determines which conditional dependencies are introduced and influences how sparse a factorization remains. The paper develops this modeling and solver machinery across several estimation examples. The scalar demonstration illustrates weighting before considering graph structure or nonlinearities.

## Critical reading

The noise model drives both the estimated state and the stated uncertainty. Correlated observations require modeling their shared information. For navigation studies, the graph should record the measurement models and the evidence supporting their covariance assumptions.

## Connections and questions

- [iSAM2](kaess2012isam2.md) describes a specific incremental inference algorithm.
- [LIO-SAM](shan2020liosam.md) shows the representation applied to real-time lidar–inertial estimation.
