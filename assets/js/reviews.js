(() => {
'use strict';
const { BUSINESS_EMAIL, copyText } = window.SpicPricing;
const {t, messages} = window.SpicI18n;

const cards = [...document.querySelectorAll('.review-card')];
const filters = [...document.querySelectorAll('.filter-btn')];
const loadMore = document.getElementById('load-more-reviews');
let currentFilter = 'all';
let expanded = false;

function renderCards() {
  const matching = cards.filter(card => currentFilter === 'all' || (card.dataset.category || '').split(/\s+/).includes(currentFilter));
  cards.forEach(card => {
    const show = matching.indexOf(card) !== -1 && (expanded || matching.indexOf(card) < 3);
    card.classList.toggle('hidden', !show);
    card.classList.toggle('flex', show);
  });
  if (loadMore) {
    loadMore.classList.toggle('hidden', matching.length <= 3);
    const label = loadMore.querySelector('span:first-child');
    if (label) label.textContent = expanded ? t('reviewsCollapse') : t('reviewsExpand', {count: matching.length - 3});
  }
}
filters.forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter || 'all';
  expanded = false;
  filters.forEach(b => {
    const active = b === button;
    b.classList.toggle('bg-primary', active);
    b.classList.toggle('text-on-primary', active);
    b.classList.toggle('bg-surface-container', !active);
    b.classList.toggle('text-on-surface', !active);
    b.setAttribute('aria-pressed', String(active));
  });
  renderCards();
}));
loadMore?.addEventListener('click', () => { expanded = !expanded; renderCards(); });
renderCards();

for (const button of document.querySelectorAll('.review-helpful')) {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    const liked = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!liked));
    button.classList.toggle('text-secondary', !liked);
    button.lastChild.textContent = ' ' + (liked ? t('helpful') : t('thankYou'));
  });
}

let rating = 5;
const stars = [...document.querySelectorAll('.star-rating-btn')];
const caption = document.getElementById('rating-caption');
const captions = messages.ratingCaptions;
function updateStars(value) {
  rating = value;
  for (const star of stars) {
    const on = Number(star.dataset.val) <= value;
    const icon = star.querySelector('.material-symbols-outlined');
    if (icon) icon.style.fill = on ? 'currentColor' : 'none';
    star.classList.toggle('text-secondary', on);
    star.classList.toggle('text-outline-variant', !on);
    star.setAttribute('aria-pressed', String(Number(star.dataset.val) === value));
  }
  if (caption) caption.textContent = t('rating', {value, caption: captions[value]});
}
stars.forEach(star => {
  star.setAttribute('aria-label', t('ratingAria', {value: star.dataset.val}));
  star.addEventListener('click', () => updateStars(Number(star.dataset.val)));
});
updateStars(5);

const form = document.getElementById('client-review-form');
const ready = document.getElementById('review-success-toast');
let letter = '';
form?.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  letter = [
    t('reviewTitle'),
    `${t('itemName')}: ${fields.get('name')}`,
    `${t('reviewCity')}: ${fields.get('city')}`,
    `${t('itemService')}: ${fields.get('service')}`,
    `${t('reviewRating')}: ${rating}/5`,
    `${t('reviewContact')}: ${fields.get('email')}`,
    '', `${t('reviewBody')}:`, String(fields.get('message') || '')
  ].join('\n');
  const href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(t('reviewSubject'))}&body=${encodeURIComponent(letter)}`;
  document.getElementById('review-mailto').href = href;
  form.classList.add('hidden');
  ready?.classList.remove('hidden');
  ready?.classList.add('flex');
  ready?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.getElementById('review-copy')?.addEventListener('click', async () => {
  const status = document.getElementById('review-status');
  try {
    await copyText(letter);
    if (status) status.textContent = t('reviewCopied');
  } catch {
    if (status) status.textContent = t('reviewCopyFailed');
  }
});
document.getElementById('review-edit')?.addEventListener('click', () => {
  ready?.classList.add('hidden');
  ready?.classList.remove('flex');
  form?.classList.remove('hidden');
});

})();
