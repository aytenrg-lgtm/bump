import { tt, L } from '../i18n';
import { useEffect, useState } from 'react';
import { useStore, type Schedule } from '../store';
import { MAX_SCHEDULES } from '../data';
import { daysLabel, timesText } from '../logic';
import { Button, I, NavBar, NavBtn, Popup, Sheet } from '../ui';

export function ScheduleSummary({ s, pad = true }: { s: Pick<Schedule, 'times' | 'days' | 'preset'>; pad?: boolean }) {
  return (
    <div className={`flex flex-col gap-[15px] text-[15px] leading-[normal] ${pad ? 'pb-[5px]' : ''}`}>
      <div className="flex flex-col gap-[8px]">
        <p className="text-[#8d94ad]">{tt("Время")}</p>
        <p className="text-[#212c3a]">{timesText(s.times, s.preset)}</p>
      </div>
      <div className="flex gap-[5px]">
        <div className="flex-1 flex flex-col gap-[8px]">
          <p className="text-[#8d94ad]">{tt("Количество дней")}</p>
          <p className="text-[#212c3a]">{daysLabel(s.days)}</p>
        </div>
        <div className="flex-1 flex flex-col gap-[8px]">
          <p className="text-[#8d94ad]">{tt("Количество поднятий")}</p>
          <p className="text-[#212c3a]">{s.times.length * s.days}</p>
        </div>
      </div>
    </div>
  );
}

/** 1.3 / 2.1 / 1.4 · Раздел «График поднятий». */
export function SchedulesScreen({ active }: { active: boolean }) {
  const { data, setData, push, back, mode } = useStore();
  const [loading, setLoading] = useState(mode.loading);
  const [menuFor, setMenuFor] = useState<Schedule | null>(null);
  const [delFor, setDelFor] = useState<Schedule | null>(null);
  const [limit, setLimit] = useState(false);

  useEffect(() => {
    if (!mode.loading) return;
    const t = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(t);
  }, [mode.loading]);

  const list = data.schedules;
  const create = () => (list.length >= MAX_SCHEDULES ? setLimit(true) : push({ name: 'form', mode: 'new' }));

  return (
    <div className="bg-white min-h-full flex flex-col">
      <NavBar left={<NavBtn onClick={() => back()}>{I.back()}</NavBtn>} right={<NavBtn onClick={() => push({ name: 'menu', from: 'schedules' })}>{I.more()}</NavBtn>} />
      <div className="flex flex-col gap-[20px] px-[15px] pb-[20px] flex-1">
        <div className="flex h-[60px] items-center justify-between py-[10px]">
          <p className="font-bold text-[20px] leading-[normal]">{tt("График поднятий")}</p>
          {(loading || list.length > 0) && (
            <button className="h-[40px] text-[15px] text-[#4c88f9]" onClick={create}>
              {tt("Создать")}
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col gap-[15px]">
            {[0, 1].map((k) => (
              <div key={k} className="bg-[#f6f7fa] rounded-[14px] pt-[20px] px-[15px] pb-[15px]">
                <div className="flex flex-col gap-[12px] skeleton">
                  <div className="bg-white rounded-[7px] h-[20px] w-[140px]" />
                  <div className="bg-white rounded-[7px] h-[14px] w-[80px]" />
                  <div className="bg-white rounded-[7px] h-[16px] w-[220px]" />
                  <div className="bg-white rounded-[7px] h-[14px] w-[260px]" />
                  <div className="bg-white rounded-[7px] h-[14px] w-[100px]" />
                  <div className="bg-white rounded-[10px] h-[44px] w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="flex flex-col gap-[25px] h-[400px] items-center justify-center">
            <div className="flex flex-col gap-[15px] text-center">
              <p className="font-medium text-[18px] leading-[normal]">{tt("У вас пока нет графиков")}</p>
              <p className="text-[15px] text-[#8d94ad] leading-[normal]">
                {tt("Задайте время и количество дней поднятий один раз — и применяйте к нужным объявлениям без повторной настройки")}
              </p>
            </div>
            <Button h={44} className="!w-[150px] px-[30px]" onClick={create}>
              {tt("Создать")}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-[15px]">
            {list.map((s) => (
              <div key={s.id} className="bg-[#f6f7fa] rounded-[14px] pt-[20px] px-[15px] pb-[15px] flex flex-col gap-[15px]">
                <div className="flex items-center justify-between gap-[10px]">
                  <p className="font-medium text-[18px] leading-[normal] min-w-0 break-words">{s.name}</p>
                  <button className="font-bold text-[16px] leading-[20px] shrink-0 pl-[10px]" onClick={() => setMenuFor(s)}>
                    •••
                  </button>
                </div>
                <ScheduleSummary s={s} />
                <Button h={44} onClick={() => push({ name: 'applySelect', scheduleId: s.id })}>
                  {tt("Применить к объявлениям")}
                </Button>
              </div>
            ))}
            {list.length < MAX_SCHEDULES && (
              <button
                onClick={create}
                className="border border-dashed border-[#b1b8c6] rounded-[14px] h-[84px] flex flex-col items-center justify-center gap-[4px]"
              >
                <span className="font-medium text-[15px] text-[#4c88f9]">{tt("+ Новый график")}</span>
                <span className="text-[14px] text-[#8d94ad]">{L.canCreateMore(MAX_SCHEDULES - list.length)}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {active && menuFor && (
        <Sheet title={tt("Управление графиком")} onClose={() => setMenuFor(null)}>
          <div className="px-[15px] pb-[34px]">
            <button
              className="w-full h-[60px] text-left text-[15px] border-b-[0.5px] border-[#f1f3f7]"
              onClick={() => {
                const id = menuFor.id;
                setMenuFor(null);
                push({ name: 'form', mode: 'edit', id });
              }}
            >
              {tt("Изменить")}
            </button>
            <button
              className="w-full h-[60px] text-left text-[15px] border-b-[0.5px] border-[#f1f3f7]"
              onClick={() => {
                setDelFor(menuFor);
                setMenuFor(null);
              }}
            >
              {tt("Удалить")}
            </button>
          </div>
        </Sheet>
      )}

      {active && delFor && (
        <Popup
          title={L.deleteTitle(delFor.name)}
          text={tt("Объявления, к которым применён этот график, продолжат подниматься до конца оплаченного срока")}
        >
          <Button
            kind="danger"
            onClick={() => {
              setData((d) => ({ ...d, schedules: d.schedules.filter((x) => x.id !== delFor.id), lastAppliedId: d.lastAppliedId === delFor.id ? null : d.lastAppliedId }));
              setDelFor(null);
            }}
          >
            {tt("Удалить")}
          </Button>
          <Button onClick={() => setDelFor(null)}>{tt("Оставить")}</Button>
        </Popup>
      )}

      {active && limit && (
        <Popup title={tt("Достигнут лимит графиков")} text={tt("Можно создать до 3 графиков. Чтобы добавить новый, удалите один из них")}>
          <Button onClick={() => setLimit(false)}>{tt("Понятно")}</Button>
        </Popup>
      )}
    </div>
  );
}
