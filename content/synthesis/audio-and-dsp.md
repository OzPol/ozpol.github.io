---
published: true
order: 7
title: Which audio representation preserves the event?
dek: An audio classifier design tests whether time-frequency patterns and summary statistics capture complementary evidence.
topics: [audio-dsp, ml-systems, optimization]
---
## Two views of a clip

One branch consumes a log-mel spectrogram or an MFCC sequence and uses convolutions across local frames and coefficients. A second branch consumes fixed-size summaries such as MFCC means and standard deviations and spectral statistics. A classifier combines the learned embedding with the summary branch. This design follows an audio-processing notebook sketch.

| Input | Evidence it can retain | Contrast to run |
|---|---|---|
| Log-mel spectrogram | Local time–frequency shape and changes in energy | Time-frequency branch with fixed window settings |
| MFCC sequence | A compressed representation of spectral envelope over time | Replace log-mel with MFCCs at the same split |
| Clip statistics | Distribution of energy and spectral features across the clip | Stats-only baseline and fused model |

## Evaluation design

Split by source recording so near-duplicate clips stay together. Use a common frame size and hop within an ablation, and compare macro F1 and per-class recall. Hold out recording conditions or noise types to probe transfer. Treat memory use and inference latency as separate metrics if the model is intended for embedded sensing.

## Reading links

[Short-time Fourier analysis](../papers/allen1977stft.md) gives the representation background. [UrbanSound](../papers/salamon2014urbansound.md) gives an environmental-sound taxonomy and dataset protocol. The [phase demo](waveforms-and-phase.md) makes the behavior of a few components visible before moving to nonstationary signals.
