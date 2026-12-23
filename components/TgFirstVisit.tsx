'use client';

import { track } from '@/lib/analytics';
import { FIRST_VISIT_OFFERS, waLink } from '@/lib/contacts';

// Первый экран для рекламы Telegram (метка startapp вида tg_...).
// Реклама обещает цену первого визита, поэтому цена и запись видны сразу,
// без вопросов. Остальные посетители видят обычный старт квиза.
export default function TgFirstVisit({
  source,
  onQuiz
}: {
  source: string;
  onQuiz: () => void;
}) {
  return (
    <div className="pt-6">
      <img
        src="/images/logo-crimson-full.webp"
        alt="STELLA — студия лазерной эпиляции"
        className="mx-auto h-14 w-auto"
      />
      <h1 className="mt-6 text-center font-display font-extrabold text-2xl leading-tight text-ink-900">
        Первый визит от 75 сомони
      </h1>
      <p className="mt-3 text-center text-sm text-ink-900/70 leading-relaxed">
        Лазерная эпиляция только для женщин. Мастера женщины, закрытые
        кабинеты. Душанбе и Худжанд.
      </p>
      <p className="mt-6 mb-3 font-semibold text-ink-900">
        Выбери зону, запись в WhatsApp:
      </p>
      <div className="space-y-2.5">
        {FIRST_VISIT_OFFERS.map((o) => (
          <a
            key={o.name}
            href={waLink(
              `Здравствуйте! Пишу из Telegram. Хочу записаться на первый визит: ${o.name.toLowerCase()}, ${o.price} сомони.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('tg_offer_whatsapp', { source, zone: o.name })}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-colors ${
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
          </a>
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
