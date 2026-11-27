import { STATIC_HISTORY, NOW_TIME } from './data';
import type { Application } from './store';
import { daysLabel, nextBump, timesText, toMin } from './logic';

export type HistRow = {
  key: string;
  title: string;
  times: string;
  done: string;
  active: boolean;
  detail?: { times: string; days: string; applied: string; next?: string; done: string };
  repeat?: { kind: 'package'; count: number } | { kind: 'schedule'; app: Application };
};

/** Время пакетного поднятия: каждые 8 часов, первое — через 5 минут после оплаты (как в макете 5.4: 07:15 → 07:20). */
function packageTimes() {
  const start = toMin(NOW_TIME) + 5;
  return [0, 8, 16].map((h) => {
    const m = (start + h * 60) % (24 * 60);
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  });
}

export function historyFor(adId: number, apps: Application[]): HistRow[] {
  const session: HistRow[] = apps
    .filter((a) => a.adId === adId)
    .slice()
    .reverse()
    .map((a) => {
      if (a.kind === 'package') {
        const count = a.packageCount!;
        const t = packageTimes().join(', ');
        const days = Math.ceil(count / 3);
        return {
          key: a.id,
          title: `${count} ${count === 3 ? 'раза' : 'раз'} (каждые 8 часов)`,
          times: t,
          done: `0 из ${count}`,
          active: true,
          detail: { times: t, days: daysLabel(days), applied: a.appliedAt, done: `0 из ${count}`, next: nextBump(packageTimes()) },
        };
      }
      const s = a.snap!;
      const total = s.times.length * s.days;
      const t = timesText(s.times, s.preset);
      return {
        key: a.id,
        title: s.name,
        times: t,
        done: `0 из ${total}`,
        active: true,
        detail: { times: t, days: daysLabel(s.days), applied: a.appliedAt, done: `0 из ${total}`, next: nextBump(s.times) },
      };
    });
  const stat: HistRow[] =
    adId === 1
      ? STATIC_HISTORY.map((h, i) => ({
          key: 's' + i,
          title: h.title,
          times: h.times,
          done: h.done,
          active: h.active,
          detail: h.detail ? { times: h.times, days: h.detail.days, applied: h.detail.applied, next: h.detail.next, done: h.done } : undefined,
          repeat: h.repeat,
        }))
      : [];
  return [...session, ...stat];
}

/** Для блока «График поднятий» на странице объявления. */
export function activeScheduleFor(adId: number, apps: Application[]): { next: string } | null {
  const last = apps.filter((a) => a.adId === adId && a.kind === 'schedule').pop();
  if (last?.snap) return { next: nextBump(last.snap.times) };
  if (adId === 1) return { next: 'Сегодня, 16:00' };
  return null;
}
