import { PACKAGES, PRESETS, NOW_TIME, type PresetKey } from './data';
import { L, tt } from './i18n';

/** Цена графика. Формула не подтверждена продуктом — см. открытые вопросы.
 *  До 30 поднятий — линейная интерполяция между пакетами 3/9/15/30;
 *  больше 30 — 5,00 ₼ + 0,167 ₼ за каждое следующее. Округление до 0,10 ₼. */
export function schedulePrice(total: number): number {
  const pts = PACKAGES.map((p) => [p.count, p.price] as const);
  let v: number;
  if (total <= pts[0][0]) v = pts[0][1];
  else if (total > 30) v = 5 + (total - 30) * 0.167;
  else {
    v = pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      if (total >= x1 && total <= x2) {
        v = y1 + ((total - x1) / (x2 - x1)) * (y2 - y1);
        break;
      }
    }
  }
  return Math.round(v * 10 + 1e-9) / 10;
}

export function money(v: number): string {
  // Как в макетах: «1980,90 ₼», «2000,00 ₼» — без разделителя тысяч
  return v.toFixed(2).replace('.', ',');
}

export function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
export const daysLabel = (n: number) => L.days(n, `${n} ${plural(n, 'день', 'дня', 'дней')}`);
export const bumpsLabel = (n: number) => L.bumps(n, `${n} ${plural(n, 'поднятие', 'поднятия', 'поднятий')}`);
export const adsDative = (n: number) => `${n} ${plural(n, 'объявлению', 'объявлениям', 'объявлениям')}`;

export const sortTimes = (t: string[]) => [...t].sort();
export const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

/** Текст времени: пресет без правок — фразой, иначе — перечислением. */
export function timesText(times: string[], preset: PresetKey | null | undefined) {
  if (preset) {
    const p = PRESETS.find((x) => x.key === preset);
    if (p && p.times.join() === sortTimes(times).join()) return tt(p.summary);
  }
  return sortTimes(times).join(', ');
}

/** Прошедшее сегодня время (часы прототипа 14:20). */
export function pastTimes(times: string[]) {
  return sortTimes(times).filter((t) => toMin(t) < toMin(NOW_TIME));
}

export function listRu(items: string[]) {
  if (items.length <= 1) return items.join('');
  return items.slice(0, -1).join(', ') + ' и ' + items[items.length - 1];
}

/** Следующее поднятие относительно часов прототипа. */
export function nextBump(times: string[]) {
  const s = sortTimes(times);
  const next = s.find((t) => toMin(t) > toMin(NOW_TIME));
  return next ? L.today(next) : L.tomorrow(s[0]);
}

export function todayStr(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export const ordinal = (i: number) => L.ordinal(i);
export const ordinalGen = (i: number) => L.pickerTitle(i);
