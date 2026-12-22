'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_TEL, siteWaLink } from '@/lib/contacts';

// Нижняя панель на телефоне. На квизах и странице отзыва не нужна.
export default function StickyCta() {
  const pathname = usePathname() ?? '/';
  const disabled = pathname.startsWith('/quiz') || pathname === '/otzyv';
  const [formVisible, setFormVisible] = useState(false);

  // Рядом с формой панель прячется, чтобы не закрывать поля и клавиатуру
  useEffect(() => {
    setFormVisible(false);
    const form = document.getElementById('zapis');
    if (disabled || !form) return;
    const observer = new IntersectionObserver(([entry]) =>
      setFormVisible(entry.isIntersecting)
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [disabled, pathname]);

  if (disabled) return null;

  return (
    <>
      <div className="h-20 bg-ink-900 lg:hidden" aria-hidden="true" />
      {!formVisible && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-ink-900/10 bg-sand-50/95 backdrop-blur px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex gap-2">
            <a
              href={siteWaLink('Хочу записаться на лазерную эпиляцию.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-crimson-500 py-3.5 text-sm font-semibold text-sand-50"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Записаться в WhatsApp
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              aria-label="Позвонить в STELLA"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-crimson-500/40 text-crimson-500"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
