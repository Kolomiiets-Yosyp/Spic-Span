(() => {
'use strict';
const regular = document.getElementById('btn-regular');
const once = document.getElementById('btn-onetime');
const hourly = document.getElementById('services-hourly-price');
const {t} = window.SpicI18n;

window.setBillingType = type => {
  if (!regular || !once || !hourly) return;
  const recurring = type === 'regular';
  regular.setAttribute('aria-pressed', String(recurring));
  once.setAttribute('aria-pressed', String(!recurring));
  regular.classList.toggle('is-selected', recurring);
  once.classList.toggle('is-selected', !recurring);
  hourly.textContent = recurring ? '€27,20' : '€32';
  const label = hourly.nextElementSibling;
  if (label) label.textContent = recurring ? t('serviceHourlyRegular') : t('serviceHourlyOnce');
};

window.toggleFaq = button => {
  const panel = button.nextElementSibling;
  if (!panel) return;
  const open = button.getAttribute('aria-expanded') !== 'true';
  for (const b of document.querySelectorAll('#faq-container button[aria-expanded]')) {
    b.setAttribute('aria-expanded', 'false');
    b.nextElementSibling?.classList.add('hidden');
    b.querySelector('.faq-icon')?.classList.remove('faq-open');
  }
  if (open) {
    button.setAttribute('aria-expanded', 'true');
    panel.classList.remove('hidden');
    button.querySelector('.faq-icon')?.classList.add('faq-open');
  }
};

for (const b of document.querySelectorAll('#faq-container button')) b.setAttribute('aria-expanded', String(!b.nextElementSibling?.classList.contains('hidden')));
window.setBillingType('regular');

// Every plus button now opens the calculator with its corresponding extra selected.
const extraKeys = ['ironing', 'fridge', 'coffee', 'plants'];
const buttons = [...document.querySelectorAll('[data-addon-add]')];
buttons.forEach((b, i) => {
  const key = extraKeys[i];
  if (!key) return;
  b.setAttribute('aria-label', t('addToQuote', {name: window.SpicPricing.ADDONS[key]?.label || key}));
  b.addEventListener('click', () => {
    window.location.href = `booking.html?addon=${encodeURIComponent(key)}`;
  });
});

})();
