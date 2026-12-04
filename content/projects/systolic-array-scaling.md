---
published: true
order: 4
title: Systolic Array Scaling on KV260
dek: Matrix-multiply accelerator experiments that distinguish compute speedup from complete-product latency.
label: Team project · RTL and FPGA implementation
icon: chip
topics: [architecture, optimization]
resources:
  - {type: repo, label: Systolic Array Scaling repository, url: 'https://github.com/OzPol/systolic-array-scaling'}
  - {type: link, label: Saved measurements and analysis, url: 'https://github.com/OzPol/systolic-array-scaling/blob/main/results/analysis/report.md'}
  - {type: link, label: RTL replay source, url: 'https://github.com/OzPol/systolic-array-scaling/blob/main/results/visualization/replay.html'}
---
## Research question

When does increasing the number of processing elements produce a corresponding improvement in end-to-end latency?

## Team implementation

This UF Computer Architecture team project compared parameterized 2×2, 4×4, and 8×8 VHDL processing-element grids under different matrix sizes and operand budgets. I worked on experimental design, measurement, visualization, and hardware analysis.

## Measured results

For a 16×16 matrix product with 16 input words per clock, the 8×8 grid delivered **9.806× compute speedup** and **3.874× complete-product speedup** over 2×2 in the saved RTL simulation. The complete-product timing includes serial readout. The archive contains 144 passing simulation cases.

The table comes from separate 16×16 out-of-context implementations on the KV260 target with a 10 ns internal timing constraint.

| PE grid | Post-route LUTs | DSPs | Setup slack |
|---|---:|---:|---:|
| 2×2 | 7,260 | 4 | +3.955 ns |
| 4×4 | 11,488 | 16 | +3.786 ns |
| 8×8 | 8,166 | 64 | +2.176 ns |

A full system measurement would also account for board I/O and memory transfer. See [Inside the first datacenter TPU](../papers/jouppi2017tpu.md) for related performance questions.
