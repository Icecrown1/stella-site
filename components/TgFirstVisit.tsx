'use client';

import { useState } from 'react';
import { captureSource, track } from '@/lib/analytics';
import { FIRST_VISIT_OFFERS, waLink } from '@/lib/contacts';
import { normalizePhoneDigits } from '@/lib/phone';

type Offer = (typeof FIRST_VISIT_OFFERS)[number];

const CITIES = ['Душанбе', 'Худжанд'] as const;
type City = (typeof CITIES)[number];

const INPUT =
  'mt-1.5 w-full min-w-0 rounded-lg border border-ink-900/15 bg-white/70 px-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-crimson-500';

// Первый экран для рекламы Telegram (метка startapp вида tg_...).
// Сначала цены, затем короткая заявка с номером: из Telegram люди нажимали
// WhatsApp, но сообщение не доходило, и связаться с ними было нельзя.
// Остальные посетители видят обычный старт квиза.
export default function TgFirstVisit({
  source,
  onQuiz
}: {
  source: string;
  onQuiz: () => void;
}) {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [city, setCity] = useState<City | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  const choose = (o: Offer | null) => {
    setOffer(o);
    setStatus('idle');
    setChecked(false);
    if (o) track('tg_offer_select', { source, zone: o.name });
    window.scrollTo({ top: 0 });
  };

  const phoneOk = phone.length === 9;
  const ready = Boolean(city && name.trim() && phoneOk);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offer || status === 'loading') return;
    setChecked(true);
    if (!ready) return;
    setStatus('loading');
    let ok = false;
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: `+992 ${phone}`,
          zone: `${offer.name}, первый визит ${offer.price} сомони`,
          city,
          page: 'реклама Telegram',
          source: captureSource()
        })
      });
      ok = res.ok;
    } catch {
      // нет связи: ниже предложим WhatsApp
    }
    setStatus(ok ? 'ok' : 'error');
    track(ok ? 'form_sent' : 'form_error', { source, zone: offer.name });
    if (ok) window.scrollTo({ top: 0 });
  };

  const logo = (
    <img
      src="/images/logo-crimson-full.webp"
      alt="STELLA — студия лазерной эпиляции"
      className="mx-auto h-14 w-auto"
    />
  );

  if (!offer) {
    return (
      <div className="pt-6">
        {logo}
        <h1 className="mt-6 text-center font-display font-extrabold text-2xl leading-tight text-ink-900">
          Первый визит от 75 сомони
        </h1>
        <p className="mt-3 text-center text-sm text-ink-900/70 leading-relaxed">
          Лазерная эпиляция только для женщин. Мастера женщины, закрытые
          кабинеты. Душанбе и Худжанд.
        </p>
        <p className="mt-6 mb-3 font-semibold text-ink-900">Что хочешь сделать?</p>
        <div className="space-y-2.5">
          {FIRST_VISIT_OFFERS.map((o) => (
            <button
              key={o.name}
              type="button"
              onClick={() => choose(o)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                o.popular
                  ? 'border-crimson-500 bg-crimson-500 text-sand-50 hover:bg-crimson-600'
                  : 'border-ink-900/15 bg-white/60 text-ink-900 hover:border-crimson-500/50'
              }`}
            >
              <span>
                <span className="block font-semibold">{o.name}</span>
                {o.note && <span className="block text-xs opacity-70">{o.note}</span>}
              </span>
              <span className="shrink-0 font-display font-bold">{o.price} с.</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink-900/60">
          Цены для новых клиенток
        </p>
        <button
          type="button"
          onClick={onQuiz}
          className="mt-4 w-full py-3 text-sm font-semibold text-crimson-500 underline underline-offset-4"
        >
          Не знаю, что выбрать: подобрать за 6 вопросов
        </button>
      </div>
    );
  }

  const waHref = waLink(
    `Здравствуйте! Пишу из Telegram. Хочу записаться на первый визит: ${offer.name.toLowerCase()}, ${offer.price} сомони.${city ? ` Город: ${city}.` : ''}`
  );
  const waClick = () => track('tg_offer_whatsapp', { source, zone: offer.name });

  if (status === 'ok') {
    return (
      <div className="pt-6 text-center" role="status">
        {logo}
        <h1 className="mt-8 font-display font-extrabold text-2xl leading-tight text-ink-900">
          Заявка принята
        </h1>
        <p className="mt-3 text-ink-900/70 leading-relaxed">
          {offer.name}, {offer.price} сомони, {city}. Администратор напишет или
          позвонит на +992 {phone} и подберёт время.
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={waClick}
          className="mt-8 block w-full rounded-full border border-crimson-500 py-4 text-base font-semibold text-crimson-500"
        >
          Написать самой в WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <button
        type="button"
        onClick={() => choose(null)}
        className="-ml-1 py-2 pr-4 text-sm font-semibold text-crimson-500"
      >
        ← Другая зона
      </button>
      <h1 className="mt-2 font-display font-extrabold text-2xl leading-tight text-ink-900">
        {offer.name}, {offer.price} сомони
      </h1>
      <p className="mt-2 text-sm text-ink-900/70">
        Оставь номер, администратор подберёт студию и время.
      </p>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium text-ink-900">Город</legend>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {CITIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={city === c}
              onClick={() => setCity(c)}
              className={`rounded-lg border py-3.5 text-base font-semibold transition-colors ${
                city === c
                  ? 'border-crimson-500 bg-crimson-500 text-sand-50'
                  : 'border-ink-900/15 bg-white/70 text-ink-900'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {checked && !city && (
          <p className="mt-1 text-xs font-medium text-crimson-600">Выбери город</p>
        )}
      </fieldset>

      <div className="mt-4">
        <label htmlFor="tg-name" className="text-sm font-medium text-ink-900">
          Имя
        </label>
        <input
          id="tg-name"
          type="text"
          autoComplete="given-name"
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Как к тебе обращаться"
          className={INPUT}
        />
        {checked && !name.trim() && (
          <p className="mt-1 text-xs font-medium text-crimson-600">Напиши имя</p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="tg-phone" className="text-sm font-medium text-ink-900">
          Телефон или WhatsApp
        </label>
        <div className="flex gap-2">
          <span className="mt-1.5 shrink-0 rounded-lg border border-ink-900/15 bg-white/70 px-3 py-3.5 text-base text-ink-900/70">
            +992
          </span>
          <input
            id="tg-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(normalizePhoneDigits(e.target.value, '+992', 9))}
            aria-invalid={checked && !phoneOk}
            placeholder="93 364 0290"
            className={INPUT}
          />
        </div>
        {checked && !phoneOk && (
          <p className="mt-1 text-xs font-medium text-crimson-600">
            Проверь номер: нужно 9 цифр после +992
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-6 w-full rounded-full bg-crimson-500 py-4 text-base font-semibold text-sand-50 hover:bg-crimson-600 transition-colors disabled:opacity-60"
      >
        {status === 'loading' ? 'Отправляем…' : 'Записаться'}
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-center text-sm font-medium text-crimson-600">
          Не получилось отправить. Попробуй ещё раз или напиши нам в WhatsApp.
        </p>
      )}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={waClick}
        className="mt-3 block py-3 text-center text-sm font-semibold text-crimson-500 underline underline-offset-4"
      >
        Или написать в WhatsApp
      </a>
    </form>
  );
}
