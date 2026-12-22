import { NextRequest, NextResponse } from 'next/server';

// Заявки с формы записи пересылаются в Telegram-чат администраторов.
// Секреты в Replit: TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.

const clean = (value: unknown, max = 100) =>
  String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = clean(body.name);
    const phone = clean(body.phone, 20);
    const phoneDigits = phone.replace(/\D/g, '');

    if (!name || phoneDigits.length < 11 || phoneDigits.length > 12) {
      return NextResponse.json(
        { ok: false, error: 'Укажите имя и телефон' },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не заданы, заявка не доставлена');
      return NextResponse.json(
        { ok: false, error: 'Форма пока не подключена к уведомлениям' },
        { status: 500 }
      );
    }

    const source = Object.entries(
      body.source && typeof body.source === 'object' ? body.source : {}
    )
      .slice(0, 6)
      .map(([k, v]) => `${clean(k, 30)}=${clean(v)}`)
      .join(' ');

    const text = [
      '📝 Новая заявка с сайта STELLA',
      `Имя: ${name}`,
      `Телефон: +${phoneDigits}`,
      `Город: ${clean(body.city, 30) || 'не указан'}`,
      `Зона: ${clean(body.zone) || 'не указана'}`,
      `Страница: ${clean(body.page) || '/'}`,
      `Источник: ${source || 'прямой заход'}`,
      `Ответить в WhatsApp: https://wa.me/${phoneDigits}`
    ].join('\n');

    const tgResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          link_preview_options: { is_disabled: true }
        })
      }
    );

    if (!tgResponse.ok) {
      console.error('Telegram API error:', await tgResponse.text());
      return NextResponse.json(
        { ok: false, error: 'Не удалось отправить уведомление' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Booking route error:', err);
    return NextResponse.json(
      { ok: false, error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
