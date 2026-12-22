'use client';

import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { STUDIOS } from '@/lib/studios';
import { PHONE_LABEL, PHONE_TEL, siteWaLink } from '@/lib/contacts';
import { normalizePhoneDigits } from '@/lib/phone';
import { captureSource, track } from '@/lib/analytics';

// Коды стран для формы записи. Первым — Таджикистан (основная аудитория).
const COUNTRY_CODES = [
  { code: '+992', country: 'Таджикистан', digits: 9, placeholder: '93 364 0290' },
  { code: '+998', country: 'Узбекистан', digits: 9, placeholder: '90 123 4567' },
  { code: '+996', country: 'Кыргызстан', digits: 9, placeholder: '700 123 456' },
  { code: '+7', country: 'Россия / Казахстан', digits: 10, placeholder: '900 123 4567' }
];

const UNDECIDED = 'Другое / уточню у администратора';

const SERVICES = [
  { value: 'Бикини + подмышки', label: 'Бикини + подмышки, 100 сомони' },
  { value: 'Бикини', label: 'Бикини, 75 сомони' },
  { value: 'Подмышки', label: 'Подмышки, 75 сомони' },
  { value: 'Ноги полностью', label: 'Ноги полностью, 150 сомони' },
  { value: 'Лицо', label: 'Лицо, 75 сомони' },
  { value: 'Всё тело', label: 'Всё тело, 350 сомони' },
  { value: 'Лазерное отбеливание', label: 'Лазерное отбеливание' },
  { value: 'Анти-акне', label: 'Анти-акне' },
  { value: 'Лазерное омоложение', label: 'Лазерное омоложение' },
  { value: UNDECIDED, label: 'Другое, подскажите мне' }
];

const CITIES = ['Душанбе', 'Худжанд'] as const;
type City = (typeof CITIES)[number];

const INPUT =
  'mt-1.5 w-full rounded-lg border border-ink-900/15 bg-sand-100/60 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-crimson-500';

export default function BookingForm({
  defaultZone,
  defaultCity
}: {
  defaultZone?: string;
  defaultCity?: City;
}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0].code);
  const [phoneDigits, setPhoneDigits] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [city, setCity] = useState<City>(defaultCity ?? 'Душанбе');
  const [zone, setZone] = useState(defaultZone ?? SERVICES[0].value);

  const selected =
    COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  const waHref = siteWaLink(
    zone === UNDECIDED
      ? `Хочу записаться. Город: ${city}. Помогите выбрать процедуру.`
      : `Хочу записаться: ${zone}. Город: ${city}.`
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phoneDigits.length !== selected.digits) {
      setPhoneError(true);
      document.getElementById('phone')?.focus();
      return;
    }
    setStatus('loading');

    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          phone: `${countryCode} ${phoneDigits}`,
          zone,
          city,
          page: window.location.pathname,
          source: captureSource()
        })
      });
      setStatus(res.ok ? 'ok' : 'error');
      track(res.ok ? 'form_sent' : 'form_error', { zone, city });
    } catch {
      setStatus('error');
      track('form_error', { zone, city });
    }
  };

  const studios = STUDIOS.filter((s) => s.city === city && s.altegioUrl);

  return (
    <section id="zapis" className="bg-crimson-500 py-14 scroll-mt-16">
      <div className="container-page grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-sand-50">
            Записаться на первый визит
          </h2>
          <p className="mt-3 text-sand-50/80 max-w-md">
            Оставьте номер, администратор подберёт студию и время. Или напишите
            нам сами.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-sand-50 px-6 py-3.5 text-sm font-semibold text-crimson-500 hover:bg-sand-100 transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Написать в WhatsApp
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center justify-center gap-2 rounded-full border border-sand-50/40 px-6 py-3.5 text-sm font-semibold text-sand-50 hover:bg-sand-50/10 transition-colors"
            >
              <Phone size={18} aria-hidden="true" />
              {PHONE_LABEL}
            </a>
          </div>
        </div>

        {status === 'ok' ? (
          <div role="status" className="rounded-xl2 bg-sand-50 p-8 text-center">
            <p className="font-display font-semibold text-lg text-ink-900">
              Заявка отправлена
            </p>
            <p className="mt-2 text-sm text-ink-900/70">
              Администратор свяжется с вами и подберёт время. Не хотите ждать?
              Напишите нам сами.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-crimson-500 px-6 py-3.5 text-sm font-semibold text-sand-50"
            >
              Написать в WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-xl2 bg-sand-50 p-5 sm:p-7 space-y-4">
            <fieldset>
              <legend className="text-sm font-medium text-ink-900">Город</legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={city === c}
                    onClick={() => setCity(c)}
                    className={`rounded-lg border py-3 text-sm font-semibold transition-colors ${
                      city === c
                        ? 'border-crimson-500 bg-crimson-500 text-sand-50'
                        : 'border-ink-900/15 bg-sand-100/60 text-ink-900'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="zone" className="text-sm font-medium text-ink-900">
                Процедура и цена первого визита
              </label>
              <select
                id="zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className={INPUT}
              >
                {SERVICES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="name" className="text-sm font-medium text-ink-900">
                Имя
              </label>
              <input
                id="name"
                name="name"
                required
                type="text"
                autoComplete="given-name"
                className={INPUT}
                placeholder="Как к вам обращаться"
              />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-medium text-ink-900">
                Телефон или WhatsApp
              </label>
              <div className="flex gap-2">
                <select
                  aria-label="Код страны"
                  value={countryCode}
                  onChange={(e) => {
                    setCountryCode(e.target.value);
                    setPhoneDigits('');
                    setPhoneError(false);
                  }}
                  className="mt-1.5 shrink-0 rounded-lg border border-ink-900/15 bg-sand-100/60 px-2 py-3 text-base focus:outline-none focus:ring-2 focus:ring-crimson-500"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code}
                    </option>
                  ))}
                </select>
                <input
                  id="phone"
                  name="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phoneDigits}
                  onChange={(e) => {
                    setPhoneDigits(
                      normalizePhoneDigits(e.target.value, countryCode, selected.digits)
                    );
                    setPhoneError(false);
                  }}
                  aria-invalid={phoneError}
                  aria-describedby="phone-hint"
                  className={`${INPUT} min-w-0`}
                  placeholder={selected.placeholder}
                />
              </div>
              <p
                id="phone-hint"
                className={`mt-1 text-xs ${phoneError ? 'text-crimson-600 font-medium' : 'text-ink-900/60'}`}
              >
                {phoneError
                  ? `Проверьте номер: нужно ${selected.digits} цифр после ${countryCode}`
                  : `${selected.country}, ${selected.digits} цифр`}
              </p>
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full rounded-full bg-crimson-500 py-4 text-base font-semibold text-sand-50 hover:bg-crimson-600 transition-colors disabled:opacity-60"
            >
              {status === 'loading' ? 'Отправляем…' : 'Записаться'}
            </button>
            {status === 'error' && (
              <p role="alert" className="text-sm text-crimson-600">
                Не получилось отправить.{' '}
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Напишите нам в WhatsApp
                </a>
                , город и зона уже подставлены.
              </p>
            )}
            <p className="text-xs text-ink-900/60 text-center">
              Процедуры проводят только женщины, в закрытом кабинете
            </p>
          </form>
        )}

        <details className="lg:col-span-2 rounded-xl border border-sand-50/25 px-5 py-4 text-sand-50">
          <summary className="cursor-pointer text-sm font-semibold">
            Выбрать время самой онлайн ({city})
          </summary>
          <p className="mt-3 text-xs text-sand-50/75">
            В онлайн-записи указаны обычные цены. Для первого визита по акции
            напишите нам или оставьте заявку.
          </p>
          <div className="mt-3 grid sm:grid-cols-2 gap-2.5">
            {studios.map((s) => (
              <a
                key={s.id}
                href={s.altegioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl bg-sand-50/10 hover:bg-sand-50/20 px-4 py-3 text-sm font-semibold transition-colors"
              >
                {s.address.split(',')[0]}
                <span className="shrink-0">Выбрать время →</span>
              </a>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
