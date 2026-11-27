// Данные прототипа. Все значения взяты из макетов «Правки флоу · по пунктам» и сценария теста.

export type Ad = {
  id: number;
  title: string;
  price: string; // как в макете: «3 599 ₼»
  photo: string;
  // Для страницы объявления (по шаблону 5.1)
  brand: string;
  model: string;
  color?: string;
  memory: string;
};

export const SHOP = {
  name: 'Tap.az',
  id: '0123456',
  phone: '(050) 000 00 00',
  startBalance: 1980.9,
  adNumber: '1234567',
};

export const ADS: Ad[] = [
  { id: 1, title: 'Apple iPhone 18 Pro Max, 256 GB', price: '3 599 ₼', photo: 'fa/51728.png', brand: 'Apple iPhone', model: '18 Pro Max', color: 'Silver', memory: '256 GB' },
  { id: 2, title: 'Apple iPhone 18 Pro, 256 GB', price: '3 199 ₼', photo: 'fa/4a0bb.png', brand: 'Apple iPhone', model: '18 Pro', memory: '256 GB' },
  { id: 3, title: 'Apple iPhone 17 Pro Max, 512 GB, Cosmic Orange', price: '2 899 ₼', photo: 'fa/92366.png', brand: 'Apple iPhone', model: '17 Pro Max', color: 'Cosmic Orange', memory: '512 GB' },
  { id: 4, title: 'Samsung Galaxy S26 Ultra, 512 GB', price: '2 699 ₼', photo: 'fa/86a91.png', brand: 'Samsung', model: 'Galaxy S26 Ultra', memory: '512 GB' },
  { id: 5, title: 'Apple iPhone Air, 256 GB, Sky Blue', price: '2 099 ₼', photo: 'fa/0df54.png', brand: 'Apple iPhone', model: 'Air', color: 'Sky Blue', memory: '256 GB' },
  { id: 6, title: 'Apple iPhone 17, 256 GB, Lavender', price: '1 899 ₼', photo: 'fa/4b80c.png', brand: 'Apple iPhone', model: '17', color: 'Lavender', memory: '256 GB' },
  { id: 7, title: 'Samsung Galaxy Z Fold7, 512 GB', price: '3 299 ₼', photo: 'fa/d679b.png', brand: 'Samsung', model: 'Galaxy Z Fold7', memory: '512 GB' },
  { id: 8, title: 'Google Pixel 10 Pro, 256 GB', price: '1 799 ₼', photo: 'fa/57a33.png', brand: 'Google', model: 'Pixel 10 Pro', memory: '256 GB' },
];

export const AD_DATE = 'Баку, сегодня 13:09';

/** Пакеты разового поднятия (прод, категория «Мобильные телефоны»). */
export const PACKAGES = [
  { count: 3, price: 1.5 },
  { count: 9, price: 2.0 },
  { count: 15, price: 3.0 },
  { count: 30, price: 5.0 },
];

/** Пакет, выбранный по умолчанию, когда графиков нет (макет «Поднять»). */
export const DEFAULT_PACKAGE = 15;

export const MAX_SCHEDULES = 3;
export const MIN_TIMES = 3;
export const MAX_TIMES = 23;
export const MAX_SELECT = 12;
export const DAY_OPTIONS = [1, 3, 5, 7, 15, 30];
export const DEFAULT_TIMES = ['10:00', '11:00', '12:00'];
export const DEFAULT_DAYS = 5;

/** Часы прототипа зафиксированы на 14:20 (сценарий «график на 1 день»). */
export const NOW_TIME = '14:20';

export type PresetKey = 'h1' | 'h2' | 'h3';
export const PRESETS: { key: PresetKey; label: string; times: string[]; summary: string }[] = [
  { key: 'h1', label: 'Каждый час', times: range(0, 22, 1), summary: 'Каждый час, с 00:00 до 22:00' },
  { key: 'h2', label: 'Каждые 2 часа', times: range(0, 22, 2), summary: 'Каждые 2 часа, с 00:00 до 22:00' },
  { key: 'h3', label: 'Каждые 3 часа', times: range(0, 21, 3), summary: 'Каждые 3 часа, с 00:00 до 21:00' },
];

function range(from: number, to: number, step: number) {
  const out: string[] = [];
  for (let h = from; h <= to; h += step) out.push(`${String(h).padStart(2, '0')}:00`);
  return out;
}

/** Расписание, которое подгружается в ?task=2, если участник не создал график в задании 1. */
export const TASK2_SEED = { name: 'Срочно продать', times: ['10:00', '13:00', '16:00', '19:00'], days: 7 };

/** Статичная история поднятий из макета 5.2 (объявление Apple iPhone 18 Pro Max). */
export type StaticHistory = {
  title: string;
  times: string;
  done: string;
  active: boolean;
  // Детали есть в макетах только у двух записей (5.3 и 5.4)
  detail?: { days: string; applied: string; next?: string };
  repeat?: { kind: 'package'; count: number };
};
export const STATIC_HISTORY: StaticHistory[] = [
  { title: 'Срочно продать', times: '10:00, 13:00, 16:00, 19:00', done: '14 из 28', active: true, detail: { days: '7 дней', applied: '23.11.2026, 09:40', next: 'Сегодня, 16:00' } },
  { title: '15 раз (каждые 8 часов)', times: '07:20, 15:20, 23:20', done: '15 из 15', active: false, detail: { days: '5 дней', applied: '16.11.2026, 07:15' }, repeat: { kind: 'package', count: 15 } },
  { title: 'График 1', times: '09:00, 12:00, 15:00', done: '9 из 21', active: true },
  { title: 'Новогодняя распродажа', times: 'Каждый час, с 00:00 до 22:00', done: '115 из 115', active: false },
  { title: '3 раза (каждые 8 часов)', times: '10:40, 18:40, 02:40', done: '3 из 3', active: false },
];
