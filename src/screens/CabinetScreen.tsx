import { useEffect, useRef, useState } from 'react';
import Cabinet from '../gen/Cabinet';
import { GenWrap } from '../gen/GenWrap';
import { useStore } from '../store';
import { money } from '../logic';
import { ADS } from '../data';
import { ServiceSheet } from './ServiceSheet';
import { TabBar } from './TabBar';

const CARD = ['33217:18882', '33217:18883', '33217:18884', '33217:18885', '33217:18886', '33217:18887', '33217:18888', '33217:18889'];

export function CabinetScreen({ scrollToAds, active }: { scrollToAds?: boolean; active: boolean }) {
  const { data, push, resetAll, lang, setLang } = useStore();
  const [single, setSingle] = useState<number | null>(null);
  const taps = useRef<number[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  // Задание 3: открыть сразу на «Мои объявления».
  useEffect(() => {
    if (!scrollToAds) return;
    const t = window.setTimeout(() => {
      const el = ref.current?.querySelector('[data-node-id="33217:18867"]') as HTMLElement | null;
      const sc = ref.current?.closest('.screen') as HTMLElement | null;
      if (el && sc) sc.scrollTop = el.offsetTop - 10;
    }, 30);
    return () => window.clearTimeout(t);
  }, [scrollToAds]);

  const on: Record<string, () => void> = {
    // Скрытый сброс: 5 тапов по логотипу магазина за 3 секунды
    'I33217:18820;24402:78661': () => {
      const now = Date.now();
      taps.current = [...taps.current.filter((t) => now - t < 3000), now];
      if (taps.current.length >= 5) resetAll();
    },
    'I33217:18820;11320:88190': () => push({ name: 'menu' }),
    '33217:18969': () => push({ name: 'schedules' }),
    'lang-switch': () => setLang(lang === 'az' ? 'ru' : 'az'),
    '33217:18870': () => push({ name: 'promoteSelect' }),
  };
  CARD.forEach((id, i) => {
    on[id] = () => push({ name: 'ad', adId: ADS[i].id });
    on[`I${id};22573:429702`] = () => setSingle(ADS[i].id); // «Рекламировать» на карточке
    on[`I${id};22573:429703`] = () => {}; // «…» и избранное — не участвуют в сценарии
  });

  return (
    <div ref={ref}>
      <GenWrap
        key={lang}
        scope="cabinet"
        on={on}
        hide={['33217:18891', '33217:18892']}
      >
        <Cabinet img={{ imgIcon: "fa/bump-up-21.svg" }} tx={{ '33217:18827': `${money(data.balance)} ₼` }} />
      </GenWrap>
      <TabBar />
      {single !== null && active && (
        <ServiceSheet adIds={[single]} onClose={() => setSingle(null)} origin="cabinetSingle" />
      )}
    </div>
  );
}
