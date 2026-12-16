(() => {
'use strict';
// Single source of truth for all illustrative estimates across the website.
// Replace these values with approved commercial rates before publication.
const BUSINESS_EMAIL = 'clean@spicspan.nl';
const {t, dateLocale} = window.SpicI18n;
const ADDONS = Object.freeze({
  windows:  { label: t('addon_windows'), price: 25, hours: 0.5 },
  oven:     { label: t('addon_oven'), price: 22, hours: 0.5 },
  fridge:   { label: t('addon_fridge'), price: 25, hours: 0.5 },
  balcony:  { label: t('addon_balcony'), price: 20, hours: 0.5 },
  ironing:  { label: t('addon_ironing'), price: 20, hours: 1 },
  coffee:   { label: t('addon_coffee'), price: 15, hours: 0.5 },
  plants:   { label: t('addon_plants'), price: 15, hours: 0.5 }
});
const SERVICES = Object.freeze({
  regular: t('regular'),
  deep: t('deep'),
  move: t('move'),
  windows: t('windows')
});
const FREQUENCIES = Object.freeze({
  weekly: { name: t('weekly'), discount: 0.15 },
  biweekly: { name: t('biweekly'), discount: 0.10 },
  once: { name: t('once'), discount: 0 }
});

function formatPrice(value) {
  return new Intl.NumberFormat(dateLocale, { style: 'currency', currency: 'EUR', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2 }).format(value);
}

function estimate({ service = 'regular', area = 65, bedrooms = 1, bathrooms = 1, frequency = 'weekly', addons = [] } = {}) {
  const sqm = Math.max(30, Math.min(250, Number(area) || 65));
  const bedroomsCount = Math.max(0, Math.min(8, Number(bedrooms) || 0));
  const bathroomsCount = Math.max(1, Math.min(6, Number(bathrooms) || 1));
  const cleaningHours = 1.5 + bedroomsCount * 0.4 + bathroomsCount * 0.5 + sqm * 0.008;

  let base = Math.max(75, 32 * cleaningHours);
  if (service === 'deep') base = 180 + Math.max(0, sqm - 65) * 1.15 + Math.max(0, bathroomsCount - 1) * 15;
  if (service === 'move') base = 260 + Math.max(0, sqm - 65) * 1.5 + Math.max(0, bathroomsCount - 1) * 18;
  if (service === 'windows') base = 45 + Math.max(0, sqm - 65) * 0.2;

  let hours = service === 'deep' ? cleaningHours * 1.7 : service === 'move' ? cleaningHours * 1.9 : service === 'windows' ? 1.5 : cleaningHours;
  let addonTotal = 0;
  for (const key of addons) {
    if (!Object.hasOwn(ADDONS, key)) continue;
    addonTotal += ADDONS[key].price;
    hours += ADDONS[key].hours;
  }
  // Recurring discounts only apply to regular cleaning, not special services.
  const discountRate = service === 'regular' ? (FREQUENCIES[frequency]?.discount || 0) : 0;
  const discount = (base + addonTotal) * discountRate;
  return { base, addons: addonTotal, discount, total: Math.max(0, base + addonTotal - discount), hours };
}

function toISODate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function tomorrow() {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + 1);
  return toISODate(date);
}
function isAllowedDate(iso) {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso || '') && iso >= tomorrow() && !Number.isNaN(new Date(`${iso}T12:00:00`).getTime());
}
function formatDate(iso) {
  if (!isAllowedDate(iso)) return t('unselected');
  return new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${iso}T12:00:00`));
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.left = '-9999px';
  document.body.appendChild(input);
  input.select();
  const success = document.execCommand('copy');
  input.remove();
  if (!success) throw new Error('Copy unavailable');
}

window.SpicPricing = Object.freeze({ BUSINESS_EMAIL, ADDONS, SERVICES, FREQUENCIES, formatPrice, estimate, toISODate, tomorrow, isAllowedDate, formatDate, copyText });
})();
