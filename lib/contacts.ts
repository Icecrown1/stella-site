// Контакты и акция первого визита: единственное место, где их менять.
import { waLink } from '@/lib/procedures';

export { waLink };

export const PHONE_TEL = '+992433772519';
export const PHONE_LABEL = '+992 43 377 25 19';

// «Пишу с сайта» в начале сообщения помогает администраторам
// отличать заявки с сайта от остальных.
export function siteWaLink(request: string): string {
  return waLink(`Здравствуйте! Пишу с сайта. ${request}`);
}

export const FIRST_VISIT_OFFERS = [
  { name: 'Бикини + подмышки', price: 100, popular: true },
  { name: 'Одна зона', price: 75, note: 'бикини, подмышки, голени или другая' },
  { name: 'Ноги полностью', price: 150 },
  { name: 'Всё тело', price: 350 }
];

export function firstVisitWaLink(name: string, price: number): string {
  return siteWaLink(`Хочу записаться на первый визит: ${name.toLowerCase()}, ${price} сомони.`);
}
