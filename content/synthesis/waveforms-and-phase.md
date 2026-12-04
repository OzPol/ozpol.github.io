---
published: true
order: 6
title: Waveforms & Phase
dek: See what phase, frequency ratio, and superposition change in the time domain and in an XY trace.
topics: [signals, estimation]
resources:
  - {type: simulation, label: Open the waveforms and Lissajous demo, id: waveforms}
---
## Start with two sinusoids

The time plot shows $x(t)=\sin(2\pi f_1t)$ and $y(t)=\sin(2\pi f_2t+\phi)$ alongside their sum. The XY plot traces the point $(x(t),y(t))$ over the same interval.

At equal frequencies, zero phase offset makes the trace a line with positive slope. A quarter-cycle offset makes a circle for equal amplitudes. At $180^\circ$, the two signals cancel in the sum while the XY trace becomes a line with negative slope.

## Frequency controls closure and beats

A rational $f_1/f_2$ means the XY trace repeats once both waves have completed whole numbers of cycles. The displayed trace can end before the first repeat. Nearby frequencies produce a slowly changing envelope in the sum. The difference $|f_1-f_2|$ gives the rate of beat maxima.

## From time plots to features

A whole-record Fourier transform reports frequencies across the interval. The [short-time Fourier transform](../papers/allen1977stft.md) localizes them to windows and introduces a resolution trade-off. [An audio classification design](audio-and-dsp.md) applies that trade-off to event recognition.
