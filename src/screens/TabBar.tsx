import { tt } from '../i18n';
/** Таббар сайта — выбран «Кабинет» (макет 33356:15617). */
export function TabBar() {
  const label = 'text-[8px] uppercase text-center leading-[normal]';
  return (
    <div className="sticky bottom-0 z-[5] w-full bg-white border-t border-[#eaebf2]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="relative flex items-end justify-between px-[15px] py-[10px]">
        <div className="flex gap-[9px] items-start">
          <div className="relative h-[35px] w-[60px]">
            <img alt="" src="fa/tab-home.svg" className="absolute" style={{ inset: '0 33.33% 42.86% 33.33%' }} />
            <p className={`absolute left-0 right-0 text-[#8d94ad] ${label}`} style={{ top: 'calc(50% + 6.5px)' }}>{tt("Главная")}</p>
          </div>
          <div className="flex flex-col gap-[5px] items-center">
            <img alt="" src="fa/b86f2.svg" className="h-[19.993px] w-[23.172px]" />
            <p className={`w-[60px] text-[#8d94ad] ${label}`}>{tt("Избранное")}</p>
          </div>
        </div>
        <div className="flex gap-[9px] items-start">
          <div className="relative h-[35px] w-[60px]">
            <img alt="" src="fa/ed098.svg" className="absolute" style={{ inset: '0 33.33% 42.86% 33.33%' }} />
            <p className={`absolute left-0 right-0 text-[#8d94ad] ${label}`} style={{ top: 'calc(50% + 7.5px)' }}>{tt("Сообщения")}</p>
          </div>
          <div className="flex flex-col gap-[5px] items-center">
            <img alt="" src="fa/tab-cabinet.svg" className="size-[19.8px]" />
            <p className={`w-[60px] text-[#ff4f08] ${label}`}>{tt("Кабинет")}</p>
          </div>
        </div>
        <div className="absolute left-1/2 top-[calc(50%-12px)] -translate-x-1/2 -translate-y-1/2 w-[60px] px-[7px] flex flex-col gap-[5px] items-center">
          <img alt="" src="fa/db04c.svg" className="size-[45px] max-w-none" />
          <p className={`whitespace-nowrap text-[#8d94ad] ${label}`}>{tt("добавить")}</p>
        </div>
      </div>
    </div>
  );
}
