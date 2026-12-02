import { tt } from '../i18n';
import { useStore } from '../store';
import { I } from '../ui';

type Item = { label: string; icon: React.ReactNode; onClick?: () => void; active?: boolean; badge?: boolean };

const ic = (src: string, inset = '0') => (
  <div className="relative size-[24px] shrink-0">
    <img alt="" src={src} className="absolute block max-w-none" style={{ inset }} />
  </div>
);

/** 1.2 · Меню кабинета B2B. Работает только «График поднятий». */
export function MenuScreen({ from }: { from: 'cabinet' | 'schedules' }) {
  const { replaceTop, back, stack } = useStore();
  const onMain = from === 'cabinet';
  const items: Item[] = [
    {
      label: tt('Основное'),
      icon: ic(onMain ? 'fa/9f861.svg' : 'fa/a7552.svg', '4.17% 6.25% 6.25% 4.17%'),
      active: onMain,
      onClick: () => back(onMain ? 1 : stack.length - 1),
    },
    { label: tt('История операций'), icon: ic('fa/4bfac.svg', '6.86% 10.88% 7.36% 11.53%') },
    {
      label: tt('График поднятий'),
      icon: ic(onMain ? 'fa/bump-up.svg' : 'fa/bump-up-blue.svg'),
      active: !onMain,
      badge: true,
      onClick: () => (onMain ? replaceTop({ name: 'schedules' }) : back()),
    },
    { label: tt('Мои карты'), icon: ic('fa/0f3a9.svg', '12.5% 5.67% 7.61% 8.33%') },
    { label: tt('Лимиты'), icon: ic('fa/365e2.svg') },
    { label: tt('Пакеты'), icon: ic('fa/0d633.svg', '11.85% 8.42% 11.36% 8.42%') },
    { label: tt('Баланс'), icon: ic('fa/c4374.svg') },
    { label: tt('Инвойсы'), icon: ic('fa/a2896.svg') },
    {
      label: tt('Профиль'),
      icon: (
        <div className="relative size-[24px] shrink-0">
          <img alt="" src="fa/e5535.svg" className="absolute block" style={{ inset: '60.4% 17.33% 8.87% 16.67%' }} />
          <img alt="" src="fa/b4a24.svg" className="absolute block" style={{ inset: '8.33% 28.21% 47.42% 27.54%' }} />
        </div>
      ),
    },
  ];
  return (
    <div className="bg-white min-h-full flex flex-col gap-[15px] items-center">
      <div className="w-full">
        <div className="bg-white flex h-[60px] items-center px-[15px] relative w-full">
          <button className="h-[60px] pr-[15px] flex items-center" onClick={() => back()}>
            {I.close()}
          </button>
          <p className="absolute left-[45px] right-[45px] text-center font-medium text-[16px] pointer-events-none">{tt("Меню")}</p>
        </div>
        <div className="grid grid-cols-2 gap-[10px] px-[15px] py-[10px]">
          {items.map((it) => (
            <button
              key={it.label}
              onClick={it.onClick}
              className="bg-[#f6f7fa] h-[96px] rounded-[20px] px-[15px] py-[20px] flex flex-col justify-center items-start gap-[15px] relative text-left"
            >
              {it.icon}
              <span className={`text-[14px] leading-[normal] ${it.active ? 'text-[#4264fd]' : 'text-[#212c3a]'}`}>{it.label}</span>
              {it.badge && (
                <span className="absolute right-[11.5px] top-[12px] bg-[#3db460] h-[21px] px-[10px] rounded-[100px] text-white text-[12px] flex items-center">{tt("Новинка")}</span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="w-full flex flex-col items-center gap-[15px]">
        <div className="h-px w-[calc(100%-30px)] bg-[#eaebf2]" />
        <div className="flex gap-[10px] h-[50px] items-center p-[15px] w-full">
          <div className="relative size-[24px]">
            <img alt="" src="fa/0c86c.svg" className="absolute block" style={{ inset: '8.33% 6.09% 8.33% 8.33%' }} />
          </div>
          <span className="text-[16px]">{tt("Выйти")}</span>
        </div>
      </div>
    </div>
  );
}
