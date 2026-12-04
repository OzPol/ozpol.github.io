const sensorA = document.querySelector('#sigma-a');
const sensorB = document.querySelector('#sigma-b');
const sensorAOutput = document.querySelector('#sigma-a-value');
const sensorBOutput = document.querySelector('#sigma-b-value');
const fusedOutput = document.querySelector('#fused-value');

function drawCurve(id, mean, sigma) {
  const samples = Array.from({ length: 141 }, (_, index) => {
    const x = -2 + index / 10;
    const plotX = 44 + (x + 2) * (572 / 14);
    const z = (x - mean) / sigma;
    const plotY = 194 - 154 * Math.exp(-(z * z) / 2);
    return `${plotX.toFixed(1)} ${plotY.toFixed(1)}`;
  });
  document.getElementById(id).setAttribute('d', `M${samples.join('L')}`);
}

function update() {
  const sigmaA = Number(sensorA.value);
  const sigmaB = Number(sensorB.value);
  const weightA = 1 / (sigmaA ** 2);
  const weightB = 1 / (sigmaB ** 2);
  const mean = (2 * weightA + 6 * weightB) / (weightA + weightB);
  const sigma = Math.sqrt(1 / (weightA + weightB));
  sensorAOutput.value = `${sigmaA.toFixed(1)} m`;
  sensorBOutput.value = `${sigmaB.toFixed(1)} m`;
  fusedOutput.value = `${mean.toFixed(2)} ± ${sigma.toFixed(2)} m`;
  drawCurve('curve-a', 2, sigmaA);
  drawCurve('curve-b', 6, sigmaB);
  drawCurve('curve-fused', mean, sigma);
}

sensorA.addEventListener('input', update);
sensorB.addEventListener('input', update);
update();
