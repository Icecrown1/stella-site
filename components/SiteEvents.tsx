'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { YM_ID, captureSource, track } from '@/lib/analytics';

export default function SiteEvents() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  // Переходы внутри сайта идут без перезагрузки, Метрика сама их не видит.
  // Первый просмотр отправляет init, здесь только следующие страницы.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    const referer = window.location.origin + lastPath.current;
    lastPath.current = pathname;
    const ym = (window as any).ym;
    if (typeof ym === 'function') ym(YM_ID, 'hit', window.location.href, { referer });
  }, [pathname]);

  useEffect(() => {
    captureSource();

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      const page = window.location.pathname;

      if (href.includes('wa.me/')) track('click_whatsapp', { page });
      else if (href.startsWith('tel:')) track('click_phone', { page });
      else if (href.includes('.alteg.io')) track('click_online_booking', { page });

      // Если форма есть на этой странице, остаёмся здесь: так сохраняются
      // выбранные зона и город.
      if (href === '/#zapis' && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        const form = document.getElementById('zapis');
        if (form) {
          e.preventDefault();
          form.scrollIntoView();
        }
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <Script id="yandex-metrika" strategy="afterInteractive">
      {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${YM_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true});`}
    </Script>
  );
}
