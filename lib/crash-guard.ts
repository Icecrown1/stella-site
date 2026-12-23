// Защита от «Application error»: если часть скриптов Next.js не загрузилась,
// React стирает готовую страницу и показывает одинаковую для всех сайтов
// строку об ошибке, без title и canonical. Google принимал её за копию
// чужого сайта (в октябре 2026 так выпали /otbelivanie и /omolozhenie).
//
// Скрипт встроен прямо в HTML и не зависит от остальных файлов: он запоминает
// страницу, пришедшую с сервера, и возвращает её на место после сбоя.
import { siteWaLink } from '@/lib/contacts';

function guard(waUrl: string) {
  const isCrash = () => document.documentElement?.id === '__next_error__';
  let saved: { html: string; cls: string } | null = null;

  const save = () => {
    if (!saved && !isCrash()) {
      saved = {
        html: document.documentElement.innerHTML,
        cls: document.documentElement.className
      };
    }
  };

  const restore = () => {
    if (!isCrash() || !saved) return;
    // Квиз без скриптов бесполезен, поэтому один раз пробуем перезагрузить.
    if (location.pathname.indexOf('/quiz') === 0) {
      try {
        if (!sessionStorage.getItem('stella-reloaded')) {
          sessionStorage.setItem('stella-reloaded', '1');
          location.reload();
          return;
        }
      } catch {}
    }
    observer.disconnect();
    const root = document.documentElement;
    root.removeAttribute('id');
    root.lang = 'ru';
    root.className = saved.cls;
    root.innerHTML = saved.html;
    // Форма без скриптов не отправится, поэтому ведём в WhatsApp.
    document.addEventListener('submit', (e) => {
      e.preventDefault();
      location.href = waUrl;
    });
  };

  const observer = new MutationObserver(restore);
  // React либо меняет id у <html>, либо заменяет <html> целиком.
  observer.observe(document, { childList: true });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['id']
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', save);
  } else {
    save();
  }
}

export const CRASH_GUARD_SCRIPT = `(${guard.toString()})(${JSON.stringify(
  siteWaLink('Хочу записаться на лазерную эпиляцию.')
)})`;
