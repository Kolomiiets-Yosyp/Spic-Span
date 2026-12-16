(() => {
'use strict';
const { ADDONS, SERVICES, FREQUENCIES, BUSINESS_EMAIL, estimate, formatPrice, formatDate, tomorrow, isAllowedDate, toISODate, copyText } = window.SpicPricing;
const {t, dateLocale} = window.SpicI18n;

const $ = id => document.getElementById(id);
const text = (id, value) => { if ($(id)) $(id).textContent = value; };
const params = new URLSearchParams(window.location.search);
const validService = service => Object.hasOwn(SERVICES, service);
const validAddon = key => Object.hasOwn(ADDONS, key);

const state = {
  currentStep: 1,
  service: validService(params.get('service')) ? params.get('service') : 'regular',
  propertyType: 'apartment',
  bedrooms: 1,
  bathrooms: 1,
  area: 65,
  frequency: 'weekly',
  addons: new Set(),
  date: isAllowedDate(params.get('date')) ? params.get('date') : tomorrow(),
  timeSlot: '09:00 - 12:00',
};
const propNames = { apartment: t('property_apartment'), herenhuis: t('property_herenhuis'), studio: t('property_studio') };
const dateList = $('booking-dates');
const datePicker = $('booking-date');
const serviceSelect = $('booking-service');
const frequencyInputs = [...document.querySelectorAll('input[name="frequency"]')];

function calculation() {
  return estimate({
    service: state.service,
    area: state.area,
    bedrooms: state.bedrooms,
    bathrooms: state.bathrooms,
    frequency: state.frequency,
    addons: [...state.addons]
  });
}

function updateSummary() {
  const amount = calculation();
  text('summary-prop-type', `${SERVICES[state.service]} · ${propNames[state.propertyType]}`);
  text('summary-rooms', t('rooms', {bedrooms: state.bedrooms, bathrooms: state.bathrooms, area: state.area}));
  text('summary-freq', state.service === 'regular' ? FREQUENCIES[state.frequency].name : t('specialOnce'));
  text('summary-datetime', `${formatDate(state.date)}, ${state.timeSlot}`);
  text('summary-hours', t('hours', {hours: amount.hours.toLocaleString(dateLocale, {maximumFractionDigits: 1})}));
  text('cost-base', formatPrice(amount.base));
  text('cost-addons', formatPrice(amount.addons));
  text('cost-discount', `−${formatPrice(amount.discount)}`);
  text('cost-total', formatPrice(amount.total));
  $('cost-discount-row')?.classList.toggle('hidden', !amount.discount);

  const extras = $('summary-addons-list');
  if (extras) {
    extras.replaceChildren();
    if (state.addons.size === 0) {
      const empty = document.createElement('span');
      empty.className = 'font-body-sm text-body-sm text-on-surface-variant italic';
      empty.textContent = t('unselected');
      extras.appendChild(empty);
    } else {
      for (const key of state.addons) {
        const chip = document.createElement('span');
        chip.className = 'addon-chip';
        chip.textContent = `${ADDONS[key].label} (+${formatPrice(ADDONS[key].price)})`;
        extras.appendChild(chip);
      }
    }
  }
}

function updateFrequencyVisibility() {
  const onlyRegular = state.service === 'regular';
  if (!onlyRegular) {
    state.frequency = 'once';
    document.querySelector('input[name="frequency"][value="once"]')?.click();
  }
  frequencyInputs.forEach(input => {
    input.disabled = !onlyRegular;
    input.closest('label')?.classList.toggle('frequency-disabled', !onlyRegular);
  });
  if (onlyRegular) {
    const checked = document.querySelector('input[name="frequency"]:checked');
    state.frequency = checked?.value || 'weekly';
  }
  let note = $('frequency-note');
  if (!note) {
    note = document.createElement('p');
    note.id = 'frequency-note';
    note.className = 'text-sm text-on-surface-variant';
    const panel = $('step-panel-2');
    panel?.firstElementChild?.insertAdjacentElement('afterend', note);
  }
  note.textContent = onlyRegular ? t('onlyRegular') : t('specialFrequency');
}

window.updatePropertyType = (type) => {
  if (!Object.hasOwn(propNames, type)) return;
  state.propertyType = type;
  updateSummary();
};
window.adjustCount = (field, delta) => {
  if (!['bedrooms', 'bathrooms'].includes(field)) return;
  const min = field === 'bedrooms' ? 0 : 1;
  const max = field === 'bedrooms' ? 8 : 6;
  state[field] = Math.max(min, Math.min(max, state[field] + delta));
  text(`${field}-val`, state[field]);
  updateSummary();
};
window.updateArea = value => {
  state.area = Math.max(30, Math.min(250, Number(value) || 65));
  text('area-display', state.area);
  updateSummary();
};
window.setFrequency = freq => {
  if (!Object.hasOwn(FREQUENCIES, freq) || state.service !== 'regular') return;
  state.frequency = freq;
  updateSummary();
};
window.toggleAddon = key => {
  if (!validAddon(key)) return;
  const checkbox = $(`addon-${key}`);
  if (checkbox?.checked) state.addons.add(key);
  else state.addons.delete(key);
  updateSummary();
};
window.setTimeSlot = slot => {
  state.timeSlot = slot.replace(/^.*\(/, '').replace(/\)$/, '') || slot;
  updateSummary();
};
window.updateLocationPreview = () => {};

function selectDate(iso) {
  if (!isAllowedDate(iso)) return;
  state.date = iso;
  if (datePicker) datePicker.value = iso;
  document.querySelectorAll('.date-card').forEach(b => {
    const active = b.dataset.date === iso;
    b.classList.toggle('bg-primary', active);
    b.classList.toggle('text-on-primary', active);
    b.classList.toggle('bg-surface-container-low', !active);
    b.classList.toggle('text-primary', !active);
    b.setAttribute('aria-pressed', String(active));
  });
  updateSummary();
}

function generateDateCards() {
  if (!dateList) return;
  dateList.replaceChildren();
  const weekdays = new Intl.DateTimeFormat(dateLocale, { weekday: 'short' });
  const months = new Intl.DateTimeFormat(dateLocale, { month: 'short' });
  const first = new Date(`${tomorrow()}T12:00:00`);
  for (let i = 0; i < 6; i += 1) {
    const d = new Date(first);
    d.setDate(d.getDate() + i);
    const iso = toISODate(d);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'date-card p-3 rounded-2xl flex flex-col items-center gap-1 bg-surface-container-low text-primary transition-all text-center';
    button.dataset.date = iso;
    button.innerHTML = `<span class="text-xs opacity-80">${months.format(d)}</span><span class="text-xl font-bold">${d.getDate()}</span><span class="text-xs opacity-90">${weekdays.format(d)}</span>`;
    button.setAttribute('aria-label', t('chooseDate', {date: formatDate(iso)}));
    button.addEventListener('click', () => selectDate(iso));
    dateList.appendChild(button);
  }
  if (datePicker) {
    datePicker.min = tomorrow();
    datePicker.value = state.date;
    datePicker.addEventListener('change', event => {
      if (isAllowedDate(event.target.value)) {
        datePicker.setCustomValidity('');
        selectDate(event.target.value);
      } else {
        datePicker.setCustomValidity(t('chooseFuture'));
        datePicker.reportValidity();
      }
    });
  }
  selectDate(state.date);
}

window.goToStep = (step, shouldScroll = true) => {
  const next = Number(step);
  if (!Number.isInteger(next) || next < 1 || next > 4) return;
  if ($('booking-success-box') && !$('booking-success-box').classList.contains('hidden')) {
    $('booking-success-box').classList.add('hidden');
    $('booking-success-box').classList.remove('flex');
    $('sidebar-main-btn')?.removeAttribute('disabled');
  }
  state.currentStep = next;
  for (let i = 1; i <= 4; i += 1) {
    const panel = $(`step-panel-${i}`);
    const button = $(`step-btn-${i}`);
    panel?.classList.toggle('hidden', i !== next);
    button?.setAttribute('aria-current', i === next ? 'step' : 'false');
    button?.classList.toggle('step-active', i === next);
  }
  if ($('top-progress-bar')) $('top-progress-bar').style.width = `${next * 25}%`;
  text('sidebar-btn-text', next === 4 ? t('prepare') : t('nextStep', {step: next + 1}));
  if ($('sidebar-main-btn')) $('sidebar-main-btn').disabled = false;
  if (shouldScroll) document.querySelector('#step-btn-1')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
window.handleSidebarAction = () => {
  if (state.currentStep < 4) window.goToStep(state.currentStep + 1);
  else window.submitBooking();
};

let letter = '';
function validateContact() {
  const ids = ['postcode-input', 'housenr-input', 'customer-name', 'customer-phone', 'customer-email'];
  const error = $('booking-validation');
  if (error) { error.textContent = ''; error.classList.add('hidden'); }
  for (const id of ids) {
    const field = $(id);
    if (!field || !field.value.trim() || !field.checkValidity()) {
      return reportError(field, t('requiredFields'));
    }
  }
  const postcode = $('postcode-input');
  if (!/^[1-9]\d{3}\s?[a-zA-Z]{2}$/.test(postcode.value.trim())) {
    return reportError(postcode, t('invalidPostcode'));
  }
  const phone = $('customer-phone');
  if (phone.value.replace(/\D/g, '').length < 9) {
    return reportError(phone, t('invalidPhone'));
  }
  if (!isAllowedDate(state.date)) {
    window.goToStep(3);
    return reportError(datePicker, t('chooseFuture'));
  }
  if (!$('booking-consent')?.checked) {
    return reportError($('booking-consent'), t('consent'));
  }
  return true;
}
function reportError(field, message) {
  const error = $('booking-validation');
  if (error) { error.textContent = message; error.classList.remove('hidden'); }
  field?.focus();
  return false;
}

function createLetter() {
  const selected = name => document.querySelector(`input[name="${name}"]:checked`);
  const address = [
    $('street-input')?.value.trim(),
    $('housenr-input')?.value.trim(),
    $('floor-input')?.value.trim(),
    $('postcode-input')?.value.toUpperCase().trim(),
    $('city-select')?.value
  ].filter(Boolean).join(', ');
  const price = calculation();
  const line = (key, value) => `${t(key)}: ${value}`;
  letter = [
    t('bookingHeading'), '',
    line('itemService', SERVICES[state.service]),
    line('itemProperty', propNames[state.propertyType]),
    t('itemRooms', {bedrooms: state.bedrooms, bathrooms: state.bathrooms, area: state.area}),
    line('itemFrequency', state.service === 'regular' ? FREQUENCIES[state.frequency].name : t('once')),
    line('itemAddons', [...state.addons].map(key => ADDONS[key].label).join(', ') || t('unselected')),
    line('itemDate', formatDate(state.date)),
    line('itemTime', state.timeSlot),
    line('itemKeys', selected('key-option')?.parentElement?.textContent.trim() || t('missing')),
    line('itemAddress', address),
    line('itemName', $('customer-name')?.value.trim()),
    line('itemPhone', $('customer-phone')?.value.trim()),
    line('itemEmail', $('customer-email')?.value.trim()),
    line('itemPayment', selected('payment-method')?.value || t('missing')),
    line('itemNotes', $('customer-note')?.value.trim() || t('none')),
    '', line('itemPrice', formatPrice(price.total)),
    t('finalEstimate')
  ].join('\n');
  return address;
}

window.submitBooking = () => {
  window.goToStep(4);
  if (!validateContact()) return;
  const address = createLetter();
  const mailto = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(t('bookingSubject', {date: formatDate(state.date)}))}&body=${encodeURIComponent(letter)}`;
  $('booking-email-link').href = mailto;
  text('success-datetime', `${formatDate(state.date)}, ${state.timeSlot}`);
  text('success-location', address);
  text('success-total', formatPrice(calculation().total));
  for (let i = 1; i <= 4; i += 1) $(`step-panel-${i}`)?.classList.add('hidden');
  const ready = $('booking-success-box');
  ready?.classList.remove('hidden');
  ready?.classList.add('flex');
  const sidebar = $('sidebar-main-btn');
  if (sidebar) sidebar.disabled = true;
  text('sidebar-btn-text', t('prepared'));
  ready?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

$('booking-copy-btn')?.addEventListener('click', async () => {
  try {
    await copyText(letter);
    text('booking-copy-status', t('copySuccess'));
  } catch {
    text('booking-copy-status', t('copyFail'));
  }
});
$('booking-edit-btn')?.addEventListener('click', () => window.goToStep(4));

// Initialize calculator and apply options passed from the homepage and service links.
serviceSelect?.addEventListener('change', event => {
  if (!validService(event.target.value)) return;
  state.service = event.target.value;
  updateFrequencyVisibility();
  updateSummary();
});
if (serviceSelect) serviceSelect.value = state.service;
if (params.get('city')) {
  const select = $('city-select');
  const city = [...(select?.options || [])].find(o => o.value === params.get('city'));
  if (city) select.value = city.value;
}
if (validAddon(params.get('addon'))) {
  const checkbox = $(`addon-${params.get('addon')}`);
  if (checkbox) { checkbox.checked = true; state.addons.add(params.get('addon')); }
}
for (const input of document.querySelectorAll('input[id^="addon-"]')) {
  if (input.checked) state.addons.add(input.id.replace('addon-', ''));
}
updateFrequencyVisibility();
generateDateCards();
updateSummary();
window.goToStep(1, false);

})();
