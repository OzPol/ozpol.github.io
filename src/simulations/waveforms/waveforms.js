const sliders = ['frequency-a', 'frequency-b', 'phase-b'].map(id => document.getElementById(id));
const outputs = sliders.map(slider => document.getElementById(`${slider.id}-value`));
const curves = ['wave-a', 'wave-b', 'wave-sum', 'wave-xy'].map(id => document.getElementById(id));

function update() {
  const [frequencyA, frequencyB, phaseDegrees] = sliders.map(slider => Number(slider.value));
  const phase = phaseDegrees * Math.PI / 180;
  const samples = Array.from({ length: 401 }, (_, index) => {
    const t = index / 200;
    return [t, Math.sin(2 * Math.PI * frequencyA * t), Math.sin(2 * Math.PI * frequencyB * t + phase)];
  });
  const coordinates = [
    ([t, a]) => [40 + 268.5 * t, 113 - 43 * a],
    ([t, , b]) => [40 + 268.5 * t, 113 - 43 * b],
    ([t, a, b]) => [40 + 268.5 * t, 113 - 43 * (a + b)],
    ([, a, b]) => [143 + 96 * a, 122 - 96 * b]
  ];
  for (const [index, curve] of curves.entries()) {
    const points = samples.map(sample => coordinates[index](sample).map(value => value.toFixed(1)).join(' '));
    curve.setAttribute('d', `M${points.join('L')}`);
  }
  outputs[0].value = `${frequencyA.toFixed(1)} Hz`;
  outputs[1].value = `${frequencyB.toFixed(1)} Hz`;
  outputs[2].value = `${phaseDegrees}°`;
}

for (const slider of sliders) slider.addEventListener('input', update);
update();
