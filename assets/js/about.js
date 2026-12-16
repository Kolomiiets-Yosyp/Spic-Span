(() => {
'use strict';
const container = document.getElementById('beforeAfterSliderContainer');
const before = document.getElementById('beforeImageWrapper');
const handle = document.getElementById('sliderHandle');
const image = document.getElementById('beforeImageTag');
if (container && before && handle && image) {
  let percentage = 50;
  const update = value => {
    percentage = Math.min(100, Math.max(0, value));
    before.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(percentage)));
    image.style.width = `${container.getBoundingClientRect().width}px`;
  };
  const fromPointer = x => {
    const bounds = container.getBoundingClientRect();
    update(((x - bounds.left) / bounds.width) * 100);
  };
  container.addEventListener('pointerdown', e => {
    container.setPointerCapture(e.pointerId);
    fromPointer(e.clientX);
  });
  container.addEventListener('pointermove', e => {
    if (container.hasPointerCapture(e.pointerId)) fromPointer(e.clientX);
  });
  handle.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    update(e.key === 'Home' ? 0 : e.key === 'End' ? 100 : percentage + (e.key === 'ArrowLeft' ? -5 : 5));
  });
  window.addEventListener('resize', () => update(percentage));
  update(50);
}

})();
