import { ShieldCheck, HeartHandshake, Sparkles, MapPin, MessageCircle } from 'lucide-react';
import { firstVisitWaLink } from '@/lib/contacts';

const TRUST_POINTS = [
  { icon: Sparkles, label: 'Все мастера — женщины' },
  { icon: HeartHandshake, label: 'Бережно, с охлаждением кожи' },
  { icon: ShieldCheck, label: 'Закрытые кабинеты' },
  { icon: MapPin, label: 'Душанбе и Худжанд' }
];

export default function Hero() {
  return (
    <section id="top" className="bg-sand-50">
      <div className="container-page grid lg:grid-cols-2 gap-10 items-center py-8 lg:py-20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-crimson-500 uppercase mb-4">
            Женская студия лазерной эпиляции
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl leading-[1.05] text-ink-900">
            Гладкая кожа
            <br />
            <span className="text-crimson-500">с Гарантией</span>
            <br />
            результата
          </h1>
          <p className="mt-6 text-lg text-ink-900/75 max-w-md">
            Первый визит от 75 сомони. А на курсе из 9 процедур действует
            гарантия: если для результата понадобится больше, следующие
            процедуры бесплатны.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={firstVisitWaLink('Бикини + подмышки', 100)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-crimson-500 px-7 py-4 text-base font-semibold text-sand-50 hover:bg-crimson-600 transition-colors shadow-lg shadow-crimson-500/20"
            >
              <MessageCircle size={20} className="shrink-0" aria-hidden="true" />
              Бикини + подмышки за 100 сомони
            </a>
            <a
              href="#zapis"
              className="w-full sm:w-auto text-center text-sm font-semibold text-crimson-500 underline underline-offset-4"
            >
              Оставить номер, вам перезвонят
            </a>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 max-w-md">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-start gap-2.5 text-sm text-ink-900/75">
                <Icon size={18} className="mt-0.5 shrink-0 text-crimson-500" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl2 bg-crimson-600">
            <img
              src="/images/hero-model.webp"
              alt="Модель студии лазерной эпиляции STELLA"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />

          </div>
        </div>
      </div>
    </section>
  );
}
