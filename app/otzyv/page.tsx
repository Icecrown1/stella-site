import type { Metadata } from 'next';
import { STUDIOS } from '@/lib/studios';

// Страница для QR-кода в студии и сообщения после визита.
export const metadata: Metadata = {
  title: 'Оставить отзыв о студии STELLA',
  description: 'Выберите студию STELLA и оставьте отзыв на Google или Яндекс Картах.',
  alternates: { canonical: 'https://laserstella.com/otzyv' },
  robots: { index: false, follow: true }
};

export default function ReviewPage() {
  const studios = STUDIOS.filter((s) => s.googlePlaceId || s.yandexOrgId);
  return (
    <main className="min-h-screen bg-sand-50 px-5 py-10">
      <div className="mx-auto max-w-md">
        <a href="/">
          <img src="/images/logo-crimson.webp" alt="STELLA" className="h-8 w-auto" />
        </a>
        <h1 className="mt-8 font-display font-extrabold text-3xl leading-tight text-ink-900">
          Как прошёл ваш визит?
        </h1>
        <p className="mt-3 text-ink-900/75">
          Выберите студию и напишите пару слов на картах. Ваш отзыв помогает
          другим женщинам решиться на первый визит.
        </p>
        <div className="mt-8 space-y-4">
          {studios.map((s) => (
            <div key={s.id} className="rounded-xl2 bg-sand-100 p-5">
              <h2 className="font-semibold text-ink-900">
                {s.city}, {s.address.split(',')[0]}
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {s.googlePlaceId && (
                  <a
                    href={`https://search.google.com/local/writereview?placeid=${s.googlePlaceId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-crimson-500 py-3 text-center text-sm font-semibold text-sand-50"
                  >
                    Google
                  </a>
                )}
                {s.yandexOrgId && (
                  <a
                    href={`https://yandex.ru/maps/org/${s.yandexOrgId}/reviews/?add-review=true`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-crimson-500/40 py-3 text-center text-sm font-semibold text-crimson-500"
                  >
                    Яндекс
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
