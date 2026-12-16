(() => {
'use strict';
const { estimate, formatPrice, tomorrow, isAllowedDate } = window.SpicPricing;
const {t} = window.SpicI18n;

const form = document.getElementById('quick-calc-form');
const serviceSelect = document.getElementById('calc-service');
const citySelect = document.getElementById('calc-city');
const dateInput = document.getElementById('calc-date');
const price = document.getElementById('calc-price-display');

if (form && serviceSelect && citySelect && dateInput && price) {
  dateInput.min = tomorrow();
  dateInput.value = tomorrow();
  const update = () => {
    price.textContent = t('from', {price: formatPrice(estimate({ service: serviceSelect.value, frequency: 'weekly' }).total)});
  };
  serviceSelect.addEventListener('change', update);
  update();
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!isAllowedDate(dateInput.value)) {
      dateInput.setCustomValidity(t('chooseFuture'));
      dateInput.reportValidity();
      return;
    }
    dateInput.setCustomValidity('');
    const params = new URLSearchParams({ service: serviceSelect.value, city: citySelect.value, date: dateInput.value });
    window.location.href = `booking.html?${params.toString()}`;
  });
  dateInput.addEventListener('change', () => dateInput.setCustomValidity(''));
}

// The service cards use explicit href parameters, independent of the display language.
})();
