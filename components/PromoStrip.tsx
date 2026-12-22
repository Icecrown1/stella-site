import { FIRST_VISIT_OFFERS, firstVisitWaLink } from '@/lib/contacts';

export default function PromoStrip() {
  return (
    <section id="aktsiya" className="bg-sand-100 py-12 scroll-mt-20">
      <div className="container-page">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink-900">
          Первый визит по акции
        </h2>
        <p className="mt-2 text-sm text-ink-900/70">
          Только для новых клиенток. Нажмите на свой вариант, и сообщение для
          записи подставится само.
        </p>
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {FIRST_VISIT_OFFERS.map((o) => (
            <a
              key={o.name}
              href={firstVisitWaLink(o.name, o.price)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col rounded-xl2 p-4 sm:p-6 transition-colors ${
                o.popular
                  ? 'bg-crimson-500 text-sand-50 hover:bg-crimson-600'
                  : 'bg-sand-50 text-ink-900 hover:bg-sand-200'
              }`}
            >
              <span className="text-sm font-semibold">{o.name}</span>
              <span className="mt-2 font-display font-extrabold text-3xl sm:text-4xl">
                {o.price}
              </span>
              <span className="text-xs opacity-75">сомони</span>
              {o.note && <span className="mt-2 text-xs opacity-75">{o.note}</span>}
              <span className="mt-auto pt-4 text-sm font-semibold underline underline-offset-4">
                Записаться
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
