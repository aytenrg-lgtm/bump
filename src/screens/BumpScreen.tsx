import { tt, L } from '../i18n';
import { useEffect, useMemo, useState } from 'react';
import { useStore, uid, type BumpOrigin, type BumpPreselect, type Snap, type Application } from '../store';
import { DEFAULT_PACKAGE, MAX_SCHEDULES, NOW_TIME, PACKAGES } from '../data';
import { bumpsLabel, daysLabel, money, pastTimes, schedulePrice, timesText, todayStr } from '../logic';
import { BottomBar, Button, I, Layer, Popup, Radio, Sheet } from '../ui';

type Sel = { type: 'package'; count: number } | { type: 'schedule'; id?: string; snap: Snap };
type Method = 'account' | 'card' | 'terminal';

const pkgLabel = (c: number) => L.pkg(c);

/** 4.1 / 4.5 / «Поднять» / сценарий 1 дня · Модалка «Поднять объявление». */
export function BumpScreen({ adIds, origin, pre, active }: { adIds: number[]; origin: BumpOrigin; pre?: BumpPreselect; active: boolean }) {
  const { data, setData, back, push, replaceTop, modalPick, setModalPick, hideToast } = useStore();
  const multi = adIds.length > 1;
  const list = data.schedules;

  const defaultSchedule = (): Sel | null => {
    if (pre?.snap) return { type: 'schedule', id: pre.snap.id, snap: pre.snap };
    const byId = (id?: string | null) => list.find((s) => s.id === id);
    const s = byId(pre?.scheduleId) ?? (list.length === 1 ? list[0] : byId(data.lastAppliedId) ?? list[0]);
    return s ? { type: 'schedule', id: s.id, snap: s } : null;
  };

  const [sel, setSel] = useState<Sel>(() => {
    if (pre?.packageCount) return { type: 'package', count: pre.packageCount };
    return defaultSchedule() ?? { type: 'package', count: DEFAULT_PACKAGE };
  });
  // Строка графика показывает выбранный график или график по умолчанию
  const [rowSchedule, setRowSchedule] = useState<Sel | null>(() => (sel.type === 'schedule' ? sel : defaultSchedule()));
  const [method, setMethod] = useState<Method>('account');
  const [chooser, setChooser] = useState(false);
  const [noMoney, setNoMoney] = useState(false);
  const [success, setSuccess] = useState<{ amount: number; service: string; method: string } | null>(null);

  // Вернулись из формы «Сохранить и выбрать» — выбираем новый график.
  useEffect(() => {
    if (!modalPick || !active) return;
    const s = list.find((x) => x.id === modalPick);
    if (s) {
      const v: Sel = { type: 'schedule', id: s.id, snap: s };
      setSel(v);
      setRowSchedule(v);
    }
    setModalPick(null);
  }, [modalPick, active, list, setModalPick]);

  // Если выбранный график изменили — подтягиваем актуальные данные.
  useEffect(() => {
    if (rowSchedule?.type !== 'schedule' || !rowSchedule.id) return;
    const s = list.find((x) => x.id === rowSchedule.id);
    if (s && s !== rowSchedule.snap) {
      const v: Sel = { type: 'schedule', id: s.id, snap: s };
      setRowSchedule(v);
      if (sel.type === 'schedule' && sel.id === s.id) setSel(v);
    }
  }, [list, rowSchedule, sel]);

  const unitPrice = useMemo(() => {
    if (sel.type === 'package') return PACKAGES.find((p) => p.count === sel.count)!.price;
    return schedulePrice(sel.snap.times.length * sel.snap.days);
  }, [sel]);
  const total = Math.round(unitPrice * adIds.length * 100) / 100;

  const pay = () => {
    const m: Method = multi ? 'account' : method;
    if (m === 'account' && data.balance + 1e-9 < total) {
      setNoMoney(true);
      return;
    }
    const appliedAt = `${todayStr()}, ${NOW_TIME}`;
    const apps: Application[] = adIds.map((adId) =>
      sel.type === 'package'
        ? { id: uid(), adId, kind: 'package', packageCount: sel.count, appliedAt }
        : { id: uid(), adId, kind: 'schedule', snap: { ...sel.snap }, appliedAt },
    );
    setData((d) => ({
      ...d,
      balance: m === 'account' ? Math.round((d.balance - total) * 100) / 100 : d.balance,
      applications: [...d.applications, ...apps],
      lastAppliedId: sel.type === 'schedule' && sel.id && d.schedules.some((s) => s.id === sel.id) ? sel.id : d.lastAppliedId,
    }));
    hideToast();
    setSuccess({
      amount: total,
      service: sel.type === 'package' ? L.pkgService(sel.count) : L.scheduleService(sel.snap.name),
      method: m === 'account' ? tt('Личный счёт') : m === 'card' ? tt('Банковская карта') : tt('Оплата в терминалах'),
    });
  };

  const finish = () => {
    setSuccess(null);
    if (origin === 'schedules' || origin === 'promote') back(2);
    else if (origin === 'cabinetSingle') replaceTop({ name: 'ad', adId: adIds[0] });
    else back();
  };

  const rs = rowSchedule?.type === 'schedule' ? rowSchedule : null;
  const late = sel.type === 'schedule' && sel.snap.days === 1 ? pastTimes(sel.snap.times) : [];

  return (
    <div className="bg-[#f6f7fa] min-h-full flex flex-col gap-[5px]">
      <div className="bg-white flex h-[60px] items-center justify-between px-[15px] border-b-[0.5px] border-[#f1f3f7] sticky top-0 z-10">
        <div className="w-[15px]" />
        <div className="flex items-center gap-[10px]">
          {I.bump(15)}
          <p className="font-medium text-[16px]">{tt("Поднять объявление")}</p>
        </div>
        <button className="h-[60px] flex items-center" onClick={() => back()}>
          {I.close()}
        </button>
      </div>

      <div className="bg-white rounded-[21px] px-[15px] py-[20px]">
        <p className="text-[15px] leading-[normal]">{tt("Объявление поднимется на первое место среди всех объявлений и в результатах поиска.")}</p>
      </div>

      <div className="bg-white rounded-[21px] px-[15px] py-[20px] flex flex-col gap-[13px]">
        <p className="font-medium text-[18px] leading-[normal] py-[5px]">{tt("Срок услуги")}</p>
        <div className="flex flex-col">
          {PACKAGES.map((p) => (
            <button key={p.count} className="h-[44px] flex items-center gap-[15px] text-left" onClick={() => setSel({ type: 'package', count: p.count })}>
              <Radio on={sel.type === 'package' && sel.count === p.count} />
              <span className="text-[15px]">
                {pkgLabel(p.count)} / {money(p.price)} ₼
              </span>
            </button>
          ))}

          {rs ? (
            <div className="flex gap-[15px] py-[12px] items-start">
              <button className="pt-[1px]" onClick={() => setSel(rs)}>
                <Radio on={sel.type === 'schedule'} />
              </button>
              <div className="flex-1 flex flex-col gap-[8px] pt-[1px] min-w-0" onClick={() => setSel(rs)}>
                <div className="flex justify-between gap-[10px]">
                  <span className="font-medium text-[15px] leading-[18px]">
                    {rs.snap.name} / {money(schedulePrice(rs.snap.times.length * rs.snap.days))} ₼
                  </span>
                  <button
                    className="text-[15px] text-[#4c88f9] leading-[18px] shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      setChooser(true);
                    }}
                  >
                    {tt("Сменить")}
                  </button>
                </div>
                <span className="text-[15px] leading-[18px]">{timesText(rs.snap.times, rs.snap.preset)}</span>
                <span className="text-[14px] text-[#8d94ad] leading-[17px]">
                  {daysLabel(rs.snap.days)} · {bumpsLabel(rs.snap.times.length * rs.snap.days)}
                </span>
              </div>
            </div>
          ) : (
            <button className="h-[44px] flex items-center gap-[17px]" onClick={() => push({ name: 'form', mode: 'modal' })}>
              {I.plus()}
              <span className="text-[15px] text-[#4c88f9]">{tt("Создать график")}</span>
              <span className="bg-[#3db460] h-[21px] px-[10px] rounded-[100px] text-[12px] text-white flex items-center">{tt("Новинка")}</span>
            </button>
          )}

          {late.length > 0 && (
            <div className="bg-[#fff9e8] rounded-[14px] px-[15px] py-[12px] text-[14px] leading-[17px]">
              {L.late(NOW_TIME, late)}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-[21px] px-[15px] py-[20px] flex flex-col gap-[10px]">
        <p className="font-medium text-[18px] leading-[normal] py-[5px]">{tt("Способ оплаты")}</p>
        <div className="flex flex-col">
          {(
            [
              ['account', L.account(money(data.balance))],
              ['card', tt('Банковская карта')],
              ['terminal', tt('Оплата в терминалах')],
            ] as [Method, string][]
          )
            .filter(([k]) => !multi || k === 'account')
            .map(([k, label]) => (
              <button key={k} className="h-[50px] flex items-center gap-[15px] text-left" onClick={() => setMethod(k)}>
                <Radio on={(multi ? 'account' : method) === k} />
                <span className="text-[15px]">{label}</span>
              </button>
            ))}
        </div>
      </div>

      <div className="px-[10px] py-[15px]">
        <p className="text-[12px] text-[#8d94ad] leading-[14px]">
          {(() => { const p = L.legal(); return (<>{p[0]}<span className="text-[#4c88f9]">{p[1]}</span>{p[2]}<span className="text-[#4c88f9]">{p[3]}</span>{p[4]}</>); })()}
        </p>
      </div>

      <BottomBar white>
        <Button onClick={pay}>{tt("Оплатить")}</Button>
      </BottomBar>

      {active && chooser && (
        <ScheduleChooser
          current={sel.type === 'schedule' ? sel.id ?? null : rs?.id ?? null}
          onClose={() => setChooser(false)}
          onNew={() => {
            setChooser(false);
            push({ name: 'form', mode: 'modal' });
          }}
          onPick={(v) => {
            setSel(v);
            setRowSchedule(v);
            setChooser(false);
          }}
        />
      )}

      {active && noMoney && (
        <Popup title={tt("Внимание!")} text={tt("На вашем Личном счёте нет достаточной суммы. Пожалуйста, пополните баланс.")}>
          <Button kind="outline" onClick={() => setNoMoney(false)}>
            {tt("Отмена")}
          </Button>
          <Button onClick={() => setNoMoney(false)}>{tt("Пополнить")}</Button>
        </Popup>
      )}

      {active && success && <SuccessPopup {...success} onOk={finish} />}
    </div>
  );
}

/** 4.3 / 4.4 · Шторка «Выберите график». */
function ScheduleChooser({ current, onClose, onPick, onNew }: { current: string | null; onClose: () => void; onPick: (s: Sel) => void; onNew: () => void }) {
  const { data } = useStore();
  const [pick, setPick] = useState<string | null>(current);
  const list = data.schedules;
  return (
    <Sheet
      title={tt("Выберите график")}
      onClose={onClose}
      footer={
        <div className="px-[15px] pt-[10px] pb-[20px]">
          <Button
            onClick={() => {
              const s = list.find((x) => x.id === pick);
              if (s) onPick({ type: 'schedule', id: s.id, snap: s });
              else onClose();
            }}
          >
            {tt("Выбрать")}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-[10px] px-[15px] py-[5px]">
        {list.map((s) => {
          const on = s.id === pick;
          return (
            <button
              key={s.id}
              onClick={() => setPick(s.id)}
              className={`bg-[#f6f7fa] rounded-[14px] p-[15px] flex gap-[15px] text-left ${on ? 'outline outline-[1.5px] -outline-offset-[1.5px] outline-[#4c88f9]' : ''}`}
            >
              <Radio on={on} />
              <div className="flex-1 flex flex-col gap-[9px] min-w-0">
                <div className="flex justify-between gap-[10px]">
                  <span className="font-medium text-[16px] leading-[20px]">{s.name}</span>
                  <span className="font-medium text-[16px] leading-[20px] whitespace-nowrap">{money(schedulePrice(s.times.length * s.days))} ₼</span>
                </div>
                <span className="text-[14px] leading-[20px]">{timesText(s.times, s.preset)}</span>
                <span className="text-[14px] text-[#8d94ad] leading-[17px]">
                  {daysLabel(s.days)} · {bumpsLabel(s.times.length * s.days)}
                </span>
              </div>
            </button>
          );
        })}
        {list.length < MAX_SCHEDULES && (
          <button className="py-[12px] text-left text-[15px] text-[#4c88f9] self-start" onClick={onNew}>
            {tt("+ Новый график")}
          </button>
        )}
      </div>
    </Sheet>
  );
}

/** 4.7 · Оплата прошла. */
function SuccessPopup({ amount, service, method, onOk }: { amount: number; service: string; method: string; onOk: () => void }) {
  return (
    <Layer>
      <div className="absolute inset-0 z-40 bg-black/40 anim-fade" />
      <div className="absolute inset-0 z-50 flex items-center justify-center px-[15px]">
        <div className="bg-white rounded-[14px] w-full flex flex-col items-center gap-[20px] pt-[25px] px-[20px] pb-[20px] anim-pop">
          <img alt="Tap.az" src="fa/logo-tapaz.svg" className="w-[60px] h-[18px]" />
          <img alt="" src="fa/success.svg" className="size-[50px]" />
          <p className="font-medium text-[18px] text-[#3db460] leading-[normal]">{tt("Оплата успешно выполнена")}</p>
          <p className="font-bold text-[24px] leading-[normal]">{money(amount)} AZN</p>
          <div className="bg-[#f6f7fa] rounded-[14px] w-full px-[15px] py-[25px] flex flex-col gap-[18px] text-[15px] leading-[18px]">
            <div className="flex">
              <span className="w-1/2 text-[#8d94ad]">{tt("Дата платежа")}</span>
              <span className="w-1/2 text-right">{todayStr()}</span>
            </div>
            <div className="flex">
              <span className="w-1/2 text-[#8d94ad]">{tt("Услуга")}</span>
              <span className="w-1/2 text-right">{service}</span>
            </div>
            <div className="flex">
              <span className="w-1/2 text-[#8d94ad]">{tt("Способ оплаты")}</span>
              <span className="w-1/2 text-right">{method}</span>
            </div>
          </div>
          <div className="w-full flex flex-col gap-[10px]">
            <Button onClick={onOk}>{tt("Понятно")}</Button>
            <Button kind="light">{tt("История операций")}</Button>
          </div>
        </div>
      </div>
    </Layer>
  );
}
