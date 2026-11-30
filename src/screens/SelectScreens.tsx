import { tt, L } from '../i18n';
import { useState } from 'react';
import { useStore } from '../store';
import { ADS, AD_DATE, MAX_SELECT } from '../data';
import { BottomBar, Button, I, NavBar, NavBtn } from '../ui';
import { ServiceSheet } from './ServiceSheet';

function Grid({ sel, toggle, orange }: { sel: number[]; toggle: (id: number) => void; orange?: boolean }) {
  return (
    <div className="flex flex-wrap justify-between gap-y-[15px]">
      {ADS.map((a) => {
        const on = sel.includes(a.id);
        return (
          <button key={a.id} onClick={() => toggle(a.id)} className="w-[calc(50%-6.5px)] flex flex-col text-left">
            <div className="relative h-[130px] w-full rounded-[14px] overflow-hidden">
              <img alt="" src={a.photo} className="absolute inset-0 size-full object-cover" />
              <div className="absolute right-0 top-0 p-[5px]">
                {on ? (
                  <img alt="" src={orange ? 'fa/check-orange.svg' : 'fa/check-blue.svg'} className="size-[20px]" />
                ) : (
                  <div className="size-[20px] rounded-[5px] bg-white border border-[#eaebf2]" />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-[5px] py-[5px]">
              <div className="flex flex-col gap-[5px] h-[59px]">
                <p className="font-bold text-[16px] leading-[20px]">{a.price}</p>
                <p className="text-[14px] leading-[17px] line-clamp-2">{a.title}</p>
              </div>
              <p className="text-[13px] text-[#8d94ad] leading-[16px]">{tt(AD_DATE)}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

const useSel = () => {
  const [sel, setSel] = useState<number[]>([]);
  const toggle = (id: number) =>
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length >= MAX_SELECT ? s : [...s, id]));
  return { sel, toggle, setSel };
};

/** «Применить к объявлениям» — выбор объявлений из раздела графиков. */
export function ApplySelectScreen({ scheduleId }: { scheduleId: string }) {
  const { push, back } = useStore();
  const { sel, toggle } = useSel();
  return (
    <div className="bg-white min-h-full flex flex-col">
      <div className="bg-white flex h-[60px] items-center gap-[20px] px-[15px] sticky top-0 z-10">
        <NavBtn onClick={() => back()}>{I.close()}</NavBtn>
        <p className="font-medium text-[16px]">
          {L.selected(sel.length, MAX_SELECT)}
        </p>
      </div>
      <div className="px-[15px] pt-[15px] pb-[20px]">
        <Grid sel={sel} toggle={toggle} />
      </div>
      <BottomBar>
        <Button disabled={sel.length === 0} onClick={() => push({ name: 'bump', adIds: sel, origin: 'schedules', pre: { scheduleId } })}>
          {L.continueN(sel.length)}
        </Button>
      </BottomBar>
    </div>
  );
}

/** 6.2 / 6.3 · «Рекламировать» — выбор объявлений из «Моих объявлений». */
export function PromoteSelectScreen({ active }: { active: boolean }) {
  const { back } = useStore();
  const { sel, toggle } = useSel();
  const [svc, setSvc] = useState(false);
  return (
    <div className="bg-white min-h-full flex flex-col">
      <NavBar
        left={<NavBtn onClick={() => back()}>{I.back()}</NavBtn>}
        right={
          <button className="text-[15px] text-[#4c88f9] h-[60px]" onClick={() => back()}>
            {tt("Отмена")}
          </button>
        }
      />
      <div className="px-[15px] py-[10px] flex flex-col gap-[20px] flex-1">
        <p className="font-bold text-[22px] leading-[27px]">{tt("Рекламировать")}</p>
        <div className="flex flex-col gap-[15px]">
          <div className="bg-[#fff9e8] rounded-[14px] p-[15px] text-[12px] leading-[16px]">
            {tt("Выберите объявления, которые вы хотите продвигать.")}
            <br />
            {tt("За раз можно выбрать не более 12 объявлений.")}
          </div>
          <Grid sel={sel} toggle={toggle} orange />
        </div>
      </div>
      {sel.length > 0 && (
        <BottomBar>
          <Button onClick={() => setSvc(true)}>{L.continueN(sel.length)}</Button>
        </BottomBar>
      )}
      {active && svc && <ServiceSheet adIds={sel} origin="promote" onClose={() => setSvc(false)} />}
    </div>
  );
}
