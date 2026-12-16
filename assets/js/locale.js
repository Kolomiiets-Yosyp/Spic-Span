(() => {
  'use strict';
  const lang = ['uk', 'en', 'nl'].includes(document.documentElement.lang) ? document.documentElement.lang : 'uk';
  const messages = {
    uk: {
      menuOpen: 'Відкрити меню', menuClose: 'Закрити меню',
      from: 'від {price}',
      chooseFuture: 'Оберіть дату не раніше завтрашнього дня.', unselected: 'Не обрано',
      weekly: 'Щотижня (-15%)', biweekly: 'Раз на 2 тижні (-10%)', once: 'Одноразово',
      regular: 'Стандартне еко-прибирання', deep: 'Генеральне (Deep Clean)', move: 'Прибирання при переїзді (Move-out)', windows: 'Миття вікон',
      addon_windows: 'Миття вікон всередині', addon_oven: 'Глибоке очищення духовки', addon_fridge: 'Миття холодильника зсередини', addon_balcony: 'Прибирання балкона / тераси', addon_ironing: 'Прасування (1 година)', addon_coffee: 'Чищення кавомашини', addon_plants: 'Догляд за рослинами',
      property_apartment: 'Апартаменти', property_herenhuis: 'Будинок / Herenhuis', property_studio: 'Студія',
      rooms: '{bedrooms} спал. · {bathrooms} санв. · {area} м²', hours: '~{hours} год',
      specialOnce: 'Разова спеціальна послуга', onlyRegular: 'Знижка надається лише на регулярне стандартне прибирання.', specialFrequency: 'Цю спеціальну послугу можна замовити одноразово. Регулярні знижки не застосовуються.',
      chooseDate: 'Обрати {date}', prepare: 'Підготувати заявку', prepared: 'Заявка підготовлена', nextStep: 'Далі — крок {step}',
      requiredFields: 'Заповніть усі обов’язкові поля коректно.', invalidPostcode: 'Перевірте поштовий індекс Нідерландів, наприклад 1017 AB.', invalidPhone: 'Вкажіть номер телефону з принаймні 9 цифр.', consent: 'Підтвердьте згоду підготувати лист із вашими даними.',
      bookingSubject: 'Запит на прибирання — {date}', bookingHeading: 'ЗАПИТ НА ПРИБИРАННЯ — SPIC SPAN NL',
      itemService: 'Послуга', itemProperty: 'Помешкання', itemRooms: 'Спальні: {bedrooms}; санвузли: {bathrooms}; площа: {area} м²', itemFrequency: 'Регулярність', itemAddons: 'Додаткові послуги', itemDate: 'Бажана дата', itemTime: 'Бажаний час', itemKeys: 'Передача ключів', itemAddress: 'Адреса', itemName: 'Ім’я', itemPhone: 'Телефон', itemEmail: 'Email', itemPayment: 'Бажаний спосіб оплати', itemNotes: 'Побажання', itemPrice: 'Орієнтовна вартість', missing: 'не вказано', none: 'немає',
      finalEstimate: 'Остаточна ціна, час і доступність потребують підтвердження компанією.',
      copySuccess: 'Текст заявки скопійовано. Тепер його можна надіслати зручним способом.', copyFail: 'Не вдалося скопіювати текст. Скористайтеся кнопкою «Відкрити пошту».',
      serviceHourlyRegular: '/ год при регулярному догляді', serviceHourlyOnce: '/ год для разового прибирання', addToQuote: 'Додати послугу до розрахунку: {name}',
      reviewsExpand: 'Показати ще ({count})', reviewsCollapse: 'Згорнути відгуки', helpful: 'Корисно', thankYou: 'Дякуємо!',
      rating: '{value} з 5 — {caption}', ratingAria: 'Оцінка {value} із 5', ratingCaptions: ['','Є зауваження','Нижче очікувань','Непогано','Дуже добре','Ідеально!'],
      reviewSubject: 'Відгук про Spic Span NL', reviewTitle: 'Відгук для Spic Span NL', reviewCity: 'Місто', reviewRating: 'Оцінка', reviewContact: 'Контактний email', reviewBody: 'Текст відгуку', reviewCopied: 'Текст скопійовано.', reviewCopyFailed: 'Не вдалося скопіювати. Скористайтеся кнопкою відкриття пошти.'
    },
    en: {
      menuOpen: 'Open menu', menuClose: 'Close menu',
      from: 'from {price}',
      chooseFuture: 'Please choose a date from tomorrow onwards.', unselected: 'None selected',
      weekly: 'Weekly (-15%)', biweekly: 'Every 2 weeks (-10%)', once: 'One-off',
      regular: 'Standard eco cleaning', deep: 'Deep cleaning', move: 'Move-out cleaning', windows: 'Window cleaning',
      addon_windows: 'Inside window cleaning', addon_oven: 'Deep oven cleaning', addon_fridge: 'Inside fridge cleaning', addon_balcony: 'Balcony / terrace cleaning', addon_ironing: 'Ironing (1 hour)', addon_coffee: 'Coffee machine cleaning', addon_plants: 'Plant care',
      property_apartment: 'Apartment', property_herenhuis: 'House / townhouse', property_studio: 'Studio',
      rooms: '{bedrooms} bed · {bathrooms} bath · {area} m²', hours: '~{hours} hrs',
      specialOnce: 'One-off specialist service', onlyRegular: 'Recurring discounts apply to regular cleaning only.', specialFrequency: 'This specialist service is available as a one-off booking; recurring discounts do not apply.',
      chooseDate: 'Select {date}', prepare: 'Prepare request', prepared: 'Request prepared', nextStep: 'Next — step {step}',
      requiredFields: 'Please complete all required fields correctly.', invalidPostcode: 'Enter a valid Dutch postcode, for example 1017 AB.', invalidPhone: 'Enter a phone number with at least 9 digits.', consent: 'Please agree to prepare an email with your details.',
      bookingSubject: 'Cleaning request — {date}', bookingHeading: 'CLEANING REQUEST — SPIC SPAN NL',
      itemService: 'Service', itemProperty: 'Property', itemRooms: 'Bedrooms: {bedrooms}; bathrooms: {bathrooms}; area: {area} m²', itemFrequency: 'Frequency', itemAddons: 'Extra services', itemDate: 'Preferred date', itemTime: 'Preferred time', itemKeys: 'Keys', itemAddress: 'Address', itemName: 'Name', itemPhone: 'Phone', itemEmail: 'Email', itemPayment: 'Preferred payment method', itemNotes: 'Notes', itemPrice: 'Estimated price', missing: 'not specified', none: 'none',
      finalEstimate: 'Final price, timing and availability are subject to confirmation by the company.',
      copySuccess: 'Request text copied. You can now send it using your preferred method.', copyFail: 'Could not copy the request. Please use “Open email” instead.',
      serviceHourlyRegular: '/hr for recurring cleaning', serviceHourlyOnce: '/hr for one-off cleaning', addToQuote: 'Add to estimate: {name}',
      reviewsExpand: 'Show more ({count})', reviewsCollapse: 'Show fewer reviews', helpful: 'Helpful', thankYou: 'Thanks!',
      rating: '{value} out of 5 — {caption}', ratingAria: 'Rating {value} out of 5', ratingCaptions: ['','Needs improvement','Below expectations','Good','Very good','Excellent!'],
      reviewSubject: 'Review of Spic Span NL', reviewTitle: 'Review for Spic Span NL', reviewCity: 'City', reviewRating: 'Rating', reviewContact: 'Contact email', reviewBody: 'Review', reviewCopied: 'Text copied.', reviewCopyFailed: 'Could not copy the text. Please open your email app instead.'
    },
    nl: {
      menuOpen: 'Menu openen', menuClose: 'Menu sluiten',
      from: 'vanaf {price}',
      chooseFuture: 'Kies een datum vanaf morgen.', unselected: 'Niet geselecteerd',
      weekly: 'Wekelijks (-15%)', biweekly: 'Elke 2 weken (-10%)', once: 'Eenmalig',
      regular: 'Standaard eco-schoonmaak', deep: 'Grondige schoonmaak', move: 'Verhuisschoonmaak', windows: 'Ramen wassen',
      addon_windows: 'Ramen binnen reinigen', addon_oven: 'Oven grondig reinigen', addon_fridge: 'Koelkast vanbinnen reinigen', addon_balcony: 'Balkon / terras schoonmaken', addon_ironing: 'Strijken (1 uur)', addon_coffee: 'Koffiemachine reinigen', addon_plants: 'Plantenverzorging',
      property_apartment: 'Appartement', property_herenhuis: 'Huis / herenhuis', property_studio: 'Studio',
      rooms: '{bedrooms} slaapk. · {bathrooms} badk. · {area} m²', hours: '~{hours} uur',
      specialOnce: 'Eenmalige specialistische schoonmaak', onlyRegular: 'De terugkerende korting geldt alleen voor reguliere schoonmaak.', specialFrequency: 'Deze dienst is alleen eenmalig te boeken. Terugkerende kortingen gelden niet.',
      chooseDate: 'Selecteer {date}', prepare: 'Aanvraag voorbereiden', prepared: 'Aanvraag voorbereid', nextStep: 'Verder — stap {step}',
      requiredFields: 'Vul alle verplichte velden correct in.', invalidPostcode: 'Vul een geldige Nederlandse postcode in, bijvoorbeeld 1017 AB.', invalidPhone: 'Vul een telefoonnummer met minimaal 9 cijfers in.', consent: 'Geef toestemming om een e-mail met je gegevens op te stellen.',
      bookingSubject: 'Schoonmaakaanvraag — {date}', bookingHeading: 'SCHOONMAAKAANVRAAG — SPIC SPAN NL',
      itemService: 'Dienst', itemProperty: 'Woning', itemRooms: 'Slaapkamers: {bedrooms}; badkamers: {bathrooms}; oppervlakte: {area} m²', itemFrequency: 'Frequentie', itemAddons: 'Extra diensten', itemDate: 'Gewenste datum', itemTime: 'Gewenste tijd', itemKeys: 'Sleutels', itemAddress: 'Adres', itemName: 'Naam', itemPhone: 'Telefoon', itemEmail: 'E-mail', itemPayment: 'Gewenste betaalmethode', itemNotes: 'Opmerkingen', itemPrice: 'Prijsindicatie', missing: 'niet opgegeven', none: 'geen',
      finalEstimate: 'De definitieve prijs, tijd en beschikbaarheid moeten door het bedrijf worden bevestigd.',
      copySuccess: 'Aanvraagtekst gekopieerd. Je kunt deze nu versturen op de manier die je wilt.', copyFail: 'Kopiëren is niet gelukt. Gebruik de knop ‘E-mail openen’.',
      serviceHourlyRegular: '/uur bij vaste schoonmaak', serviceHourlyOnce: '/uur bij eenmalige schoonmaak', addToQuote: 'Toevoegen aan prijsindicatie: {name}',
      reviewsExpand: 'Meer tonen ({count})', reviewsCollapse: 'Minder reviews tonen', helpful: 'Nuttig', thankYou: 'Bedankt!',
      rating: '{value} van 5 — {caption}', ratingAria: 'Beoordeling {value} van 5', ratingCaptions: ['','Kan beter','Onder verwachting','Goed','Zeer goed','Uitstekend!'],
      reviewSubject: 'Review van Spic Span NL', reviewTitle: 'Review voor Spic Span NL', reviewCity: 'Stad', reviewRating: 'Beoordeling', reviewContact: 'Contact-e-mail', reviewBody: 'Review', reviewCopied: 'Tekst gekopieerd.', reviewCopyFailed: 'Kopiëren is niet gelukt. Open je e-mailprogramma.'
    }
  };
  const get = (key, values = {}) => {
    const template = messages[lang][key] ?? messages.uk[key] ?? key;
    return String(template).replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
  };
  window.SpicI18n = Object.freeze({lang, t:get, messages: messages[lang], dateLocale: {uk:'uk-UA',en:'en-GB',nl:'nl-NL'}[lang]});
})();
