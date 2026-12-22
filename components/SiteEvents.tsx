'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { captureSource, track } from '@/lib/analytics';

// Яндекс Метрика включается секретом NEXT_PUBLIC_YM_ID (номер счётчика).
const RAW_YM_ID = process.env.NEXT_PUBLIC_YM_ID;
const YM_ID = RAW_YM_ID && /^\d+$/.test(RAW_YM_ID) ? RAW_YM_ID : null;

export default function SiteEvents() {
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

  if (!YM_ID) return null;
  return (
    <Script id="yandex-metrika" strategy="afterInteractive">
      {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${YM_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true});`}
    </Script>
  );
}
