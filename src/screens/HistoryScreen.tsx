import { tt, L } from '../i18n';
import { useState } from 'react';
import { useStore } from '../store';
import { ADS, SHOP } from '../data';
import { historyFor, type HistRow } from '../history';
import { Button, Chip, I, NavBar, NavBtn, Sheet } from '../ui';

/** 5.2 · История поднятий + шторки 5.3 / 5.4. */
export function HistoryScreen({ adId, active }: { adId: number; active: boolean }) {
  const { data, back, push } = useStore();
  const ad = ADS.find((a) => a.id === adId)!;
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const [open, setOpen] = useState<HistRow | null>(null);
  const rows = historyFor(adId, data.applications).filter((r) => (filter === 'all' ? true : filter === 'active' ? r.active : !r.active));

  return (
    <div className="bg-[#f6f7fa] min-h-full flex flex-col gap-[5px]">
      <NavBar left={<NavBtn onClick={() => back()}>{I.back()}</NavBtn>} title={tt("История поднятий")} />
      <div className="bg-white rounded-[21px] px-[15px] py-[20px] flex gap-[12px] items-center">
        <img alt="" src={ad.photo} className="size-[80px] rounded-[14px] object-cover shrink-0" />
        <div className="flex flex-col gap-[5px] min-w-0">
          <p className="font-bold text-[16px] leading-[20px]">{ad.price.replace(' ₼', ' AZN')}</p>
          <p className="text-[14px] leading-[17px]">{ad.title}</p>
          <p className="text-[14px] text-[#8d94ad] leading-[17px]">{L.adNumber(SHOP.adNumber)}</p>
        </div>
      </div>
      <div className="bg-white rounded-[21px] px-[15px] py-[20px] flex flex-col gap-[20px] flex-1">
        <p className="font-bold text-[18px] leading-[normal] text-[#2f1f19] py-[5px]">{tt("Графики")}</p>
        <div className="flex flex-col gap-[15px]">
          <div className="flex gap-[8px]">
            <Chip orange selected={filter === 'all'} onClick={() => setFilter('all')}>
              <span className="text-[14px]">{tt("Все")}</span>
            </Chip>
            <Chip orange selected={filter === 'active'} onClick={() => setFilter('active')}>
              <span className="text-[14px]">{tt("Активные")}</span>
            </Chip>
            <Chip orange selected={filter === 'done'} onClick={() => setFilter('done')}>
              <span className="text-[14px]">{tt("Завершённые")}</span>
            </Chip>
          </div>
          <div className="flex flex-col">
            {rows.map((r) => (
              <button
                key={r.key}
                onClick={() => r.detail && setOpen(r)}
                className="h-[74px] py-[15px] flex items-center justify-between border-b-[0.5px] border-[#f1f3f7] text-left"
              >
                <div className="w-[165px] flex flex-col gap-[5px] text-[15px] leading-[normal]">
                  <p className="text-[#212c3a]">{r.title}</p>
                  <p className="text-[#8d94ad] truncate">{r.times}</p>
                </div>
                <div className="flex flex-col gap-[4px] items-end text-[15px] text-right leading-[normal]">
                  <p className="font-medium">{r.done}</p>
                  <p className={`w-[96px] ${r.active ? 'text-[#3db460]' : 'text-[#a4a4a4]'}`}>{r.active ? tt('Активно') : tt('Завершено')}</p>
                </div>
                <div className="h-[40px] px-[5px] flex items-center">{I.chevSmall()}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {active && open?.detail && (
        <Sheet
          title={open.title}
          onClose={() => setOpen(null)}
          footer={
            !open.active && open.repeat ? (
              <div className="px-[15px] pt-[10px] pb-[20px]">
                <Button
                  onClick={() => {
                    const rep = open.repeat!;
                    setOpen(null);
                    push({
                      name: 'bump',
                      adIds: [adId],
                      origin: 'history',
                      pre: rep.kind === 'package' ? { packageCount: rep.count } : { snap: rep.app.snap },
                    });
                  }}
                >
                  {tt("Повторить")}
                </Button>
              </div>
            ) : undefined
          }
        >
          <div className="px-[15px] pt-[10px] pb-[20px] flex flex-col gap-[25px] text-[15px] leading-[18px]">
            <p className={open.active ? 'text-[#3db460]' : 'text-[#7f8cbb]'}>{open.active ? tt('Активно') : tt('Завершено')}</p>
            <div className="flex flex-col gap-[20px]">
              <div className="flex flex-col gap-[18px]">
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[#8d94ad]">{tt("Время")}</span>
                  <span>{open.detail.times}</span>
                </div>
                <Row k={tt("Количество дней")} v={open.detail.days} />
                <Row k={tt("Дата применения")} v={open.detail.applied} />
              </div>
              <div className="h-px bg-[#eaebf2]" />
              <div className="flex flex-col gap-[18px]">
                <Row k={tt("Выполнено")} v={open.detail.done} />
                {open.active && open.detail.next && <Row k={tt("Следующее поднятие")} v={open.detail.next} />}
              </div>
            </div>
          </div>
        </Sheet>
      )}
    </div>
  );
}

const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex">
    <span className="w-1/2 text-[#8d94ad]">{k}</span>
    <span className="w-1/2 text-right">{v}</span>
  </div>
);
