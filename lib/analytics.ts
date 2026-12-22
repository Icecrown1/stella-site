// Источник визита и события. Источник запоминается на время визита,
// чтобы метка рекламы не терялась при переходе между страницами.
// Счётчик Яндекс Метрики «STELLA сайт». Номер не секретный, он виден в коде страницы.
export const YM_ID = 115283823;

const KEY = 'stella_source';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

export type Source = Record<string, string>;

export function captureSource(): Source {
  if (typeof window === 'undefined') return {};
  let saved: Source = {};
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  } catch {
    // хранилище недоступно: работаем без него
  }

  const query = new URLSearchParams(window.location.search);
  const fresh: Source = {};
  UTM_KEYS.forEach((k) => {
    const v = query.get(k);
    if (v) fresh[k] = v.slice(0, 100);
  });

  // Метка из ссылки t.me/бот?startapp=МЕТКА
  const startapp =
    query.get('tgWebAppStartParam') ??
    new URLSearchParams(window.location.hash.slice(1)).get('tgWebAppStartParam') ??
    query.get('startapp');
  if (startapp) fresh.startapp = startapp.slice(0, 100);

  if (!Object.keys(fresh).length && !Object.keys(saved).length && document.referrer) {
    try {
      const host = new URL(document.referrer).hostname;
      if (host !== window.location.hostname) fresh.referrer = host;
    } catch {
      // некорректный referrer
    }
  }

  const source = Object.keys(fresh).length ? fresh : saved;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(source));
  } catch {
    // хранилище недоступно
  }
  return source;
}

export function track(event: string, data?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...data });
  if (typeof w.ym === 'function') w.ym(YM_ID, 'reachGoal', event, data);
}
