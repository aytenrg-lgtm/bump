import AdPage from '../gen/AdPage';
import { GenWrap } from '../gen/GenWrap';
import { useStore } from '../store';
import { ADS } from '../data';
import { activeScheduleFor } from '../history';

// Карточки «Объявления магазина» на странице 5.1 → id объявления
const SHOP_CARDS: Record<string, number> = {
  '33350:13303': 1, '33350:13304': 2, '33350:13305': 3, '33350:13306': 4,
  '33350:13307': 5, '33350:13308': 6, '33350:13309': 7, '33350:13310': 8,
};

/** 5.1 · Страница объявления по шаблону макета. */
export function AdScreen({ adId }: { adId: number }) {
  const { data, push, back, stack, lang, setLang } = useStore();
  const ad = ADS.find((a) => a.id === adId)!;
  const active = activeScheduleFor(adId, data.applications);

  const on: Record<string, () => void> = {
    'I33328:13922;6262:51419': () => back(),
    // Исключение для сценария: логотип tap.az ведёт в кабинет
    'I33328:13922;6262:51420': () => back(stack.length - 1),
    '33328:13936': () => push({ name: 'history', adId }),
    'lang-switch': () => setLang(lang === 'az' ? 'ru' : 'az'),
    'I33328:13947;21653:265979': () => push({ name: 'bump', adIds: [adId], origin: 'ad' }),
  };
  Object.entries(SHOP_CARDS).forEach(([id, n]) => {
    on[id] = () => (n === adId ? undefined : push({ name: 'ad', adId: n }));
  });

  const hide: string[] = [];
  if (!active) hide.push('33328:13933');
  if (!ad.color) hide.push('33328:13963');

  return (
    <GenWrap
      scope={`ad${adId}`}
      on={on}
      hide={hide}
      css={`& [data-name="Breadcrumb"]{width:auto!important}
& [data-name="Service name"]{width:auto!important;display:flex!important;gap:5px;align-items:center}
& [data-name="Service name"] > *{position:relative!important;left:auto!important;top:auto!important}`}
    >
      <AdPage
        tx={{
          '33328:13931': ad.price,
          '33328:13932': ad.title,
          '33328:13941': active?.next,
          'I33328:13959;1920:59243': ad.brand,
          'I33328:13962;1920:59243': ad.model,
          'I33328:13965;1920:59243': ad.color,
          'I33328:13968;1920:59243': ad.memory,
        }}
        img={{ imgProductImage: ad.photo }}
      />
    </GenWrap>
  );
}
