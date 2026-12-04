import { escape } from './pages.mjs';

function slider(id, label, { min, max, step, value, initial }) {
  return `<label for="${id}"><span>${escape(label)}</span><output for="${id}" id="${id}-value">${escape(initial)}</output></label>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">`;
}

export function crossingDemo() {
  return `<article class="entry">
    <header class="entry-head">
      <a class="back-link" href="../../projects/autracoor/">← Autracoor</a>
      <h1>Clearance at a shared crossing</h1>
      <p class="entry-dek">Two vehicles travel at constant speed. The highlighted intervals begin when the front enters the shared crossing and end when the rear clears it.</p>
    </header>
    <div class="fusion-layout demo-layout">
      <div class="fusion-controls">
        ${slider('speed-a', 'Vehicle A speed', { min: 3, max: 9, step: 0.1, value: 6, initial: '6.0 m/s' })}
        <p>Vehicle B travels at 8 m/s. Change A’s speed to find a separation of at least 0.5 s.</p>
        <div class="fusion-answer">
          <span class="mono">Signed time gap</span><output id="crossing-gap" aria-live="polite">−1.00 s</output>
          <small id="crossing-status">Overlap</small>
        </div>
      </div>
      <figure class="fusion-figure">
        <svg viewBox="0 0 640 230" role="img" aria-labelledby="crossing-plot-title">
          <title id="crossing-plot-title">Occupancy time windows for vehicles A and B</title>
          <g class="plot-axis"><path d="M48 176H608M48 44V176"/>
            ${[0, 2, 4, 6, 8, 10].map(t => `<text x="${48 + 56 * t}" y="202" text-anchor="middle">${t} s</text>`).join('')}
            <text x="17" y="79">A</text><text x="17" y="137">B</text>
          </g>
          <line id="crossing-a" class="plot-interval plot-interval-a" x1="235" x2="309" y1="73" y2="73"/>
          <line class="plot-interval plot-interval-b" x1="244" x2="300" y1="131" y2="131"/>
        </svg>
        <figcaption class="plot-legend"><span class="legend-a" id="crossing-a-window">A · 3.33–4.67 s</span><span class="legend-b">B · 3.50–4.50 s</span></figcaption>
      </figure>
    </div>
  </article>`;
}

export function waveformsDemo() {
  return `<article class="entry">
    <header class="entry-head">
      <a class="back-link" href="../../synthesis/waveforms-and-phase/">← Waveforms &amp; Phase note</a>
      <h1>Waveforms &amp; Phase</h1>
      <p class="entry-dek">Change the frequency and phase of two unit sinusoids. Compare their sum over two seconds with the XY trajectory formed by plotting one signal against the other.</p>
    </header>
    <div class="fusion-layout demo-layout">
      <div class="fusion-controls">
        ${slider('frequency-a', 'Frequency A', { min: 0.5, max: 5, step: 0.5, value: 1, initial: '1.0 Hz' })}
        ${slider('frequency-b', 'Frequency B', { min: 0.5, max: 5, step: 0.5, value: 1.5, initial: '1.5 Hz' })}
        ${slider('phase-b', 'Phase of B', { min: 0, max: 360, step: 5, value: 45, initial: '45°' })}
        <p>Try equal frequencies and a 90° phase offset to trace a circle.</p>
      </div>
      <div class="demo-plots">
        <figure class="fusion-figure">
          <svg viewBox="0 0 600 245" role="img" aria-labelledby="waveform-plot-title">
            <title id="waveform-plot-title">Two time-domain sinusoids and their sum</title>
            <g class="plot-axis"><path d="M40 24V203H577M40 113H577"/>
              <text x="40" y="228">0 s</text><text x="308" y="228" text-anchor="middle">1 s</text><text x="577" y="228" text-anchor="end">2 s</text>
              <text x="16" y="33">2</text><text x="7" y="198">−2</text>
            </g>
            <path id="wave-a" class="curve curve-a"/><path id="wave-b" class="curve curve-b"/><path id="wave-sum" class="curve curve-fused"/>
          </svg>
          <figcaption class="plot-legend"><span class="legend-a">Signal A</span><span class="legend-b">Signal B</span><span class="legend-fused">Sum</span></figcaption>
        </figure>
        <figure class="fusion-figure demo-xy">
          <svg viewBox="0 0 285 245" role="img" aria-labelledby="xy-plot-title">
            <title id="xy-plot-title">Lissajous trace of signal B against signal A</title>
            <g class="plot-axis"><path d="M43 122H243M143 22V222"/>
              <text x="254" y="127">A</text><text x="151" y="21">B</text>
            </g><path id="wave-xy" class="curve curve-fused"/>
          </svg><figcaption class="plot-legend"><span>Lissajous trace</span></figcaption>
        </figure>
      </div>
    </div>
  </article>`;
}
