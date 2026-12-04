const speed = document.getElementById('speed-a');
const speedDisplay = document.getElementById('speed-a-value');
const signedGap = document.getElementById('crossing-gap');
const status = document.getElementById('crossing-status');
const interval = document.getElementById('crossing-a');
const aWindow = document.getElementById('crossing-a-window');

function update() {
  const velocity = Number(speed.value);
  const aStart = 20 / velocity;
  const aEnd = 28 / velocity;
  const bStart = 3.5;
  const bEnd = 4.5;
  const gap = Math.max(aStart, bStart) - Math.min(aEnd, bEnd);
  speedDisplay.value = `${velocity.toFixed(1)} m/s`;
  signedGap.value = `${gap < 0 ? '−' : ''}${Math.abs(gap).toFixed(2)} s`;
  status.textContent = gap < 0 ? 'Overlap' : gap < 0.5 ? 'Below the 0.5 s margin' : 'Meets the 0.5 s margin';
  interval.setAttribute('x1', 48 + 56 * aStart);
  interval.setAttribute('x2', 48 + 56 * aEnd);
  aWindow.textContent = `A · ${aStart.toFixed(2)}–${aEnd.toFixed(2)} s`;
}

speed.addEventListener('input', update);
update();
